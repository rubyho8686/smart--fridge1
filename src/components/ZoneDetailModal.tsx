import React, { useState, useRef, useEffect } from 'react';
import { FoodItem, Language } from '../types';
import { FRIDGE_ZONES, QUICK_TAGS } from '../data/zones';
import { I18N_DATA } from '../data/i18n';
import { ClayAnimalIllustration } from './ClayAnimalIllustration';
import { compressImageFile, compressDataUrl } from '../utils/imageCompressor';
import {
  Camera,
  Image as ImageIcon,
  Trash2,
  X,
  Plus,
  Minus,
  Calendar,
  DollarSign,
  AlertCircle,
  Video,
  Check,
  Sparkles,
} from 'lucide-react';

interface ZoneDetailModalProps {
  zoneId: number;
  items: FoodItem[];
  lang: Language;
  onClose: () => void;
  onSaveItem: (newItem: Omit<FoodItem, 'id' | 'createdAt'>) => void;
  onDeleteItem: (id: string) => void;
  onOpenSafetyModal: (foodName: string) => void;
  getDaysDiff: (dateStr: string) => number;
}

export const ZoneDetailModal: React.FC<ZoneDetailModalProps> = ({
  zoneId,
  items,
  lang,
  onClose,
  onSaveItem,
  onDeleteItem,
  onOpenSafetyModal,
  getDaysDiff,
}) => {
  const zone = FRIDGE_ZONES.find((z) => z.id === zoneId) || FRIDGE_ZONES[0];
  const t = I18N_DATA[lang];
  const zoneItems = items.filter((i) => i.zone === zoneId);

  // Form states
  const [itemName, setItemName] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<string>('1');
  const [price, setPrice] = useState<string>('');
  const [expiry, setExpiry] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().split('T')[0];
  });
  const [images, setImages] = useState<string[]>([]);

  // Live Camera stream state
  const [isLiveCameraActive, setIsLiveCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  // Handle multi-selection of quick tags
  const toggleQuickTag = (tag: string) => {
    let newTags: string[];
    if (selectedTags.includes(tag)) {
      newTags = selectedTags.filter((t) => t !== tag);
    } else {
      newTags = [...selectedTags, tag];
    }
    setSelectedTags(newTags);

    // If item name is empty or matches previous tags, auto-update item name
    if (newTags.length > 0) {
      setItemName(newTags.join(' '));
    }
  };

  // Add offset days to expiry
  const addDaysToExpiry = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setExpiry(d.toISOString().split('T')[0]);
  };

  // Handle image upload from file / camera — 自動降解析壓縮至 5cm×5cm 清晰尺寸
  const [isCompressing, setIsCompressing] = useState(false);

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsCompressing(true);
        const compressed = await compressImageFile(file);
        setImages([compressed]);
      } catch (err) {
        console.warn('Image compression failed, using original:', err);
        // fallback：壓縮失敗時用原始 DataURL
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setImages([event.target.result as string]);
          }
        };
        reader.readAsDataURL(file);
      } finally {
        setIsCompressing(false);
      }
    }
    // reset input
    e.target.value = '';
  };

  // Start live camera stream
  const startLiveCamera = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
        });
        streamRef.current = stream;
        setIsLiveCameraActive(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } else {
        // Trigger native camera input instead
        fileInputRef.current?.click();
      }
    } catch (err) {
      console.warn('Camera access denied/failed, falling back to file input:', err);
      fileInputRef.current?.click();
    }
  };

  const stopLiveCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsLiveCameraActive(false);
  };

  const takeLiveSnapshot = async () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const rawDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        // 自動降解析壓縮至 5cm×5cm 清晰尺寸
        try {
          setIsCompressing(true);
          const compressed = await compressDataUrl(rawDataUrl);
          setImages([compressed]);
        } catch {
          setImages([rawDataUrl]); // fallback
        } finally {
          setIsCompressing(false);
        }
      }
      stopLiveCamera();
    }
  };

  // Cleanup camera stream on unmount
  useEffect(() => {
    return () => {
      stopLiveCamera();
    };
  }, []);

  const handleSave = () => {
    const trimmedName = itemName.trim();
    if (!trimmedName) {
      alert(lang === 'zh' ? '請輸入或點選食材名稱' : 'Please provide ingredient name');
      return;
    }

    // Default quantity is 1 if empty or invalid
    const parsedQty = parseInt(quantity, 10);
    const finalQty = isNaN(parsedQty) || parsedQty <= 0 ? 1 : parsedQty;
    const finalPrice = parseFloat(price) || 0;

    onSaveItem({
      zone: zoneId,
      name: trimmedName,
      tags: selectedTags,
      quantity: finalQty,
      price: finalPrice,
      expiry: expiry || new Date().toISOString().split('T')[0],
      images: images,
    });

    // Reset form
    setItemName('');
    setSelectedTags([]);
    setQuantity('1');
    setPrice('');
    setImages([]);
    const d = new Date();
    d.setDate(d.getDate() + 7);
    setExpiry(d.toISOString().split('T')[0]);
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs flex flex-col justify-end sm:justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl max-h-[92vh] flex flex-col max-w-md mx-auto w-full overflow-hidden shadow-2xl border border-amber-100">
        {/* Header */}
        <div className="p-3.5 border-b border-amber-100 flex items-center justify-between bg-amber-50/80 sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-amber-200 shadow-xs shrink-0">
              <ClayAnimalIllustration id={zone.id} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-amber-950 leading-tight">
                {zone.name[lang]}
              </h2>
              <p className="text-[11px] text-amber-700 font-medium">
                {zone.desc[lang]} • {zone.temp}
              </p>
            </div>
          </div>
          <button
            id="close-zone-modal-btn"
            onClick={() => {
              stopLiveCamera();
              onClose();
            }}
            className="p-1.5 rounded-full hover:bg-amber-200 text-stone-500 hover:text-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {/* =========================================================================
              1. 大框圖式呈現在上方 (Large Picture Frame on Top)
             ========================================================================= */}
          <div className="bg-amber-50/70 p-3 rounded-2xl border border-amber-200/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-amber-600" />
                <span>食品照片紀錄 (手機相機直接連動)</span>
              </span>
              {images.length > 0 && (
                <button
                  onClick={() => setImages([])}
                  className="text-[11px] text-rose-600 font-bold hover:underline flex items-center gap-0.5"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>清除相片</span>
                </button>
              )}
            </div>

            {/* Large Camera / Preview Frame */}
            <div className="relative w-full h-44 sm:h-48 rounded-2xl bg-amber-100/40 border-2 border-dashed border-amber-300 overflow-hidden flex flex-col items-center justify-center group shadow-inner">
              {isCompressing ? (
                <div className="text-center p-3 space-y-2 animate-pulse">
                  <div className="w-12 h-12 rounded-full bg-amber-200/70 text-amber-700 flex items-center justify-center mx-auto text-xl shadow-xs">
                    ⏳
                  </div>
                  <p className="font-extrabold text-xs text-amber-950">
                    正在壓縮照片至 5cm×5cm 顯示品質...
                  </p>
                </div>
              ) : isLiveCameraActive ? (
                <div className="relative w-full h-full bg-black">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 inset-x-0 flex justify-center gap-3 z-10">
                    <button
                      onClick={takeLiveSnapshot}
                      className="bg-amber-500 hover:bg-amber-600 text-white font-black px-4 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shadow-lg active:scale-95"
                    >
                      <Camera className="w-4 h-4" />
                      <span>{t.takeSnapshot}</span>
                    </button>
                    <button
                      onClick={stopLiveCamera}
                      className="bg-stone-800/80 text-white font-bold px-3 py-1.5 rounded-xl text-xs"
                    >
                      {t.closeCamera}
                    </button>
                  </div>
                </div>
              ) : images.length > 0 ? (
                <div className="relative w-full h-full">
                  <img
                    src={images[0]}
                    alt="Food item captured"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                    已壓縮 (5cm×5cm)
                  </div>
                </div>
              ) : (
                <div className="text-center p-3 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-amber-200/70 text-amber-700 flex items-center justify-center mx-auto text-xl shadow-xs">
                    📷
                  </div>
                  <div>
                    <p className="font-extrabold text-xs text-amber-950">
                      點選下方按鈕直接連動手機相機拍照
                    </p>
                    <p className="text-[10px] text-amber-700/80">
                      拍攝包裝、標籤或食材，照片將呈現於此大框
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Hidden File Inputs */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleImageFile}
            />
            <input
              type="file"
              ref={galleryInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleImageFile}
            />

            {/* Mobile Camera Direct Link Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="bg-amber-500 hover:bg-amber-600 active:scale-98 text-white py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>{t.photoCamera}</span>
              </button>

              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                className="bg-white hover:bg-amber-50 active:scale-98 text-amber-900 border border-amber-300 py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-all"
              >
                <ImageIcon className="w-4 h-4 text-amber-600" />
                <span>{t.photoGallery}</span>
              </button>
            </div>
          </div>

          {/* =========================================================================
              2. 快捷鍵鈕 (牛肉、豬肉、雞肉、蝦子、海鮮、加熱、早餐、湯料、小菜、素食、即食)
                 可複選快捷鍵鈕的輸入
             ========================================================================= */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold text-amber-950 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>{t.quickTagTitle}</span>
              </label>
              {selectedTags.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedTags([])}
                  className="text-[10px] text-stone-400 hover:text-stone-600"
                >
                  清除已選 ({selectedTags.length})
                </button>
              )}
            </div>

            {/* 11 Quick Buttons with Multi-select Support */}
            <div className="flex flex-wrap gap-1.5">
              {QUICK_TAGS.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleQuickTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center gap-1 shadow-2xs ${
                      isSelected
                        ? 'bg-amber-600 text-white ring-2 ring-amber-400 shadow-xs'
                        : 'bg-amber-50 hover:bg-amber-100/80 text-amber-950 border border-amber-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* =========================================================================
              3. 食品資訊輸入欄位 (名稱、數量[未填表示1]、金額、效期)
             ========================================================================= */}
          <div className="space-y-2.5 bg-stone-50/80 p-3 rounded-2xl border border-stone-200">
            {/* Food Name */}
            <div>
              <label className="text-[11px] font-bold text-stone-700 block mb-1">
                食材名稱：
              </label>
              <input
                id="input-item-name"
                type="text"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder={t.itemNamePlaceholder}
                className="w-full bg-white border border-amber-300/90 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-amber-400 focus:border-amber-500 outline-none shadow-2xs"
              />
            </div>

            {/* Quantity (未填表示數量 1 個) & Price */}
            <div className="grid grid-cols-2 gap-2">
              {/* Quantity Field */}
              <div>
                <label className="text-[11px] font-bold text-stone-700 block mb-1">
                  數量 (預設 1 個)：
                </label>
                <div className="flex items-center bg-white border border-amber-300/90 rounded-xl shadow-2xs overflow-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      const cur = parseInt(quantity, 10) || 1;
                      if (cur > 1) setQuantity((cur - 1).toString());
                    }}
                    className="px-2.5 py-2 text-amber-800 hover:bg-amber-100 font-bold active:bg-amber-200"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    id="input-item-quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="1"
                    className="w-full text-center text-xs sm:text-sm font-bold text-amber-950 outline-none py-1.5"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const cur = parseInt(quantity, 10) || 1;
                      setQuantity((cur + 1).toString());
                    }}
                    className="px-2.5 py-2 text-amber-800 hover:bg-amber-100 font-bold active:bg-amber-200"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Price Field */}
              <div>
                <label className="text-[11px] font-bold text-stone-700 block mb-1">
                  預估金額 ($)：
                </label>
                <div className="relative">
                  <input
                    id="input-item-price"
                    type="number"
                    min="0"
                    step="1"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="金額 ($)"
                    className="w-full bg-white border border-amber-300/90 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-amber-400 outline-none shadow-2xs"
                  />
                </div>
              </div>
            </div>

            {/* Expiry Date + Quick Buttons */}
            <div>
              <label className="text-[11px] font-bold text-stone-700 block mb-1">
                賞味 / 有效期限：
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="input-item-expiry"
                  type="date"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="flex-1 bg-white border border-amber-300/90 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-amber-400 outline-none shadow-2xs"
                />
              </div>
              <div className="flex gap-1.5 mt-1.5">
                <button
                  type="button"
                  onClick={() => addDaysToExpiry(7)}
                  className="flex-1 bg-amber-100 hover:bg-amber-200 text-amber-900 py-1 rounded-lg text-xs font-bold active:scale-95 transition-all"
                >
                  +7天
                </button>
                <button
                  type="button"
                  onClick={() => addDaysToExpiry(15)}
                  className="flex-1 bg-amber-100 hover:bg-amber-200 text-amber-900 py-1 rounded-lg text-xs font-bold active:scale-95 transition-all"
                >
                  +15天
                </button>
                <button
                  type="button"
                  onClick={() => addDaysToExpiry(30)}
                  className="flex-1 bg-amber-100 hover:bg-amber-200 text-amber-900 py-1 rounded-lg text-xs font-bold active:scale-95 transition-all"
                >
                  +30天
                </button>
              </div>
            </div>

            {/* Save Item Button */}
            <button
              id="save-food-item-btn"
              type="button"
              onClick={handleSave}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-extrabold py-2.5 rounded-xl text-xs sm:text-sm shadow-md active:scale-98 transition-all flex items-center justify-center gap-1.5 mt-2"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>{t.saveBtn}</span>
            </button>
          </div>

          {/* =========================================================================
              4. 分區內存放食材列表 (Items Stored in this Zone)
             ========================================================================= */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <h3 className="font-extrabold text-stone-800 text-xs sm:text-sm flex items-center justify-between">
              <span>{t.zoneItemsListTitle}</span>
              <span className="text-xs text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded-full">
                共 {zoneItems.length} 項
              </span>
            </h3>

            {zoneItems.length === 0 ? (
              <div className="text-center py-6 text-stone-400 text-xs bg-stone-50 rounded-2xl border border-dashed border-stone-200">
                {t.emptyZone}
              </div>
            ) : (
              <div className="space-y-2">
                {zoneItems.map((item) => {
                  const diff = getDaysDiff(item.expiry);
                  const isExpired = diff < 0;

                  return (
                    <div
                      key={item.id}
                      className="bg-white border border-amber-200/80 rounded-xl p-2.5 flex items-center justify-between gap-2 shadow-xs"
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        {item.images && item.images.length > 0 ? (
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-11 h-11 object-cover rounded-lg border border-amber-200 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 bg-amber-100/80 rounded-lg flex items-center justify-center text-lg shrink-0">
                            🍲
                          </div>
                        )}

                        <div className="truncate">
                          <div className="font-bold text-stone-900 text-xs sm:text-sm flex items-center gap-1.5">
                            <span className="truncate">{item.name}</span>
                            <span className="text-[11px] bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded font-black shrink-0">
                              x{item.quantity || 1}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                            <span className="text-amber-800 font-bold">
                              ${item.price || 0}
                            </span>
                            <span
                              className={`font-semibold px-1.5 py-0.2 rounded-full text-[10px] ${
                                isExpired
                                  ? 'bg-rose-500 text-white'
                                  : diff <= 3
                                  ? 'bg-rose-100 text-rose-800'
                                  : diff <= 7
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {isExpired
                                ? `過期 ${Math.abs(diff)} 天`
                                : `剩 ${diff} 天`}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {isExpired && (
                          <button
                            onClick={() => onOpenSafetyModal(item.name)}
                            className="bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold px-2 py-1 rounded-lg text-[10px] border border-rose-200"
                          >
                            鑑別指南
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteItem(item.id)}
                          className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
