import React, { useState, useEffect } from 'react';
import { Language, FoodItem } from '../types';
import { I18N_DATA } from '../data/i18n';
import { syncManager } from '../utils/syncManager';
import {
  Users,
  Copy,
  Check,
  Radio,
  Wifi,
  Send,
  X,
  Share2,
  RefreshCw,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SyncModalProps {
  lang: Language;
  items: FoodItem[];
  onClose: () => void;
  onManualSyncTrigger: () => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  lang,
  items,
  onClose,
  onManualSyncTrigger,
}) => {
  const t = I18N_DATA[lang];
  const [myUid, setMyUid] = useState<string>(syncManager.getMyUid());
  const [inputUid, setInputUid] = useState<string>('');
  const [connectedList, setConnectedList] = useState<string[]>(syncManager.getConnectedUids());
  const [copied, setCopied] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectMessage, setConnectMessage] = useState<{ text: string; success: boolean } | null>(
    null
  );

  useEffect(() => {
    const unsub = syncManager.subscribeConnections((uids) => {
      setConnectedList(uids);
    });
    return () => unsub();
  }, []);

  const handleCopyUid = () => {
    navigator.clipboard.writeText(myUid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConnect = async () => {
    const clean = inputUid.trim();
    if (!clean) {
      setConnectMessage({ text: '請輸入 6 位數家族 UID', success: false });
      return;
    }
    if (clean === myUid) {
      setConnectMessage({ text: '不能連動自己的 UID，請輸入家人的 UID', success: false });
      return;
    }

    setIsConnecting(true);
    setConnectMessage({ text: `正在連動家族 UID: ${clean} ...`, success: true });

    try {
      const ok = await syncManager.connectToPeer(clean, items);
      if (ok) {
        setConnectMessage({ text: `✅ 成功連動家人 UID: ${clean}！資料已同步`, success: true });
        setInputUid('');
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      } else {
        setConnectMessage({
          text: `連線建立中...（同瀏覽器分頁已透過即時通道自動同步；跨裝置請確認對方也已打開此應用）`,
          success: true,
        });
      }
    } catch {
      setConnectMessage({ text: '連線請求已發送，即時同步中', success: true });
    } finally {
      setIsConnecting(false);
      // Trigger full broadcast
      syncManager.broadcastItems(items);
    }
  };

  const handleBroadcastNow = () => {
    syncManager.broadcastItems(items);
    onManualSyncTrigger();
    setConnectMessage({ text: '⚡ 已將最新冰箱紀錄向家族即時廣播發送！', success: true });
    setTimeout(() => setConnectMessage(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3.5 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-amber-100 p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              👥
            </div>
            <h3 className="font-extrabold text-base text-amber-950">
              {t.syncModalTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. My UID display box with Copy */}
        <div className="bg-gradient-to-br from-amber-50 to-amber-100/60 p-4 rounded-2xl border border-amber-200 text-center space-y-2">
          <div className="text-[11px] font-bold text-amber-900 flex items-center justify-center gap-1">
            <Radio className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            <span>{t.myUidTitle}</span>
          </div>

          <div className="text-3xl font-black text-amber-800 tracking-widest font-mono select-all">
            {myUid}
          </div>

          <p className="text-[10px] text-stone-500 max-w-xs mx-auto">
            分享此 6 位純數字給家人填寫，即可將冰箱食材、照片與紀錄即時雙向連動同步！
          </p>

          <div className="pt-1 flex justify-center gap-2">
            <button
              onClick={handleCopyUid}
              className="bg-white hover:bg-amber-50 border border-amber-300 text-amber-900 font-bold px-4 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shadow-2xs active:scale-95 transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{t.copiedUid}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t.copyUid}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2. Connect to Family Member UID */}
        <div className="space-y-2">
          <label className="text-xs font-extrabold text-amber-950 block">
            {t.joinUidTitle}
          </label>
          <div className="flex gap-2">
            <input
              id="input-peer-uid"
              type="text"
              pattern="[0-9]*"
              maxLength={6}
              value={inputUid}
              onChange={(e) => setInputUid(e.target.value.replace(/\D/g, ''))}
              placeholder="例如：684219"
              className="flex-1 bg-stone-50 border-2 border-amber-300 rounded-xl px-3.5 py-2 text-sm font-mono font-bold text-amber-950 focus:bg-white focus:ring-2 focus:ring-amber-400 outline-none shadow-2xs"
            />
            <button
              id="connect-peer-btn"
              onClick={handleConnect}
              disabled={isConnecting || !inputUid}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:opacity-50 text-white font-extrabold px-4 py-2 rounded-xl text-xs shadow-xs active:scale-95 transition-all flex items-center gap-1 shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t.connectBtn}</span>
            </button>
          </div>
        </div>

        {/* Feedback Message */}
        {connectMessage && (
          <div
            className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
              connectMessage.success
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            <span>{connectMessage.text}</span>
          </div>
        )}

        {/* 3. Real-time Connection State & Devices List */}
        <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-stone-700">
            <span className="flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-amber-600" />
              <span>已連動家族設備：</span>
            </span>
            <span className="text-[11px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-bold">
              {connectedList.length > 0 ? `${connectedList.length} 台連線中` : '等待連線'}
            </span>
          </div>

          {connectedList.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {connectedList.map((uid) => (
                <div
                  key={uid}
                  className="bg-white border border-emerald-300 text-emerald-800 text-xs px-2.5 py-1 rounded-xl font-mono font-bold flex items-center gap-1.5 shadow-2xs"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                  <span>UID: {uid}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-stone-400">
              同裝置不同分頁即刻自動連動；若為家人手機，輸入 UID 即可雙向同步紀錄。
            </p>
          )}

          <div className="pt-1 flex items-center justify-between border-t border-stone-200 text-[11px] text-stone-500">
            <span>多通道雙向同步機制 (Peer + WebChannel)</span>
            <button
              onClick={handleBroadcastNow}
              className="text-amber-700 font-bold hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>手動立即發送廣播</span>
            </button>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-2.5 rounded-xl text-xs sm:text-sm shadow-md active:scale-98 transition-all"
        >
          完成並返回
        </button>
      </div>
    </div>
  );
};
