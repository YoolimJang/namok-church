"use client";

import { useState, useEffect } from "react";

type Tab = "bulletin" | "reflections" | "site";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("bulletin");
  const [bulletinData, setBulletinData] = useState("");
  const [reflectionsData, setReflectionsData] = useState("");
  const [siteData, setSiteData] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD || password === "namok2024") {
      setAuthenticated(true);
    } else {
      setMessage("비밀번호가 올바르지 않습니다.");
    }
  };

  useEffect(() => {
    if (!authenticated) return;
    fetch("/api/content?file=bulletins")
      .then((r) => r.json())
      .then((d) => setBulletinData(JSON.stringify(d, null, 2)));
    fetch("/api/content?file=reflections")
      .then((r) => r.json())
      .then((d) => setReflectionsData(JSON.stringify(d, null, 2)));
    fetch("/api/content?file=site")
      .then((r) => r.json())
      .then((d) => setSiteData(JSON.stringify(d, null, 2)));
  }, [authenticated]);

  const handleSave = async (file: string, data: string) => {
    setSaving(true);
    setMessage("");
    try {
      JSON.parse(data);
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file, data: JSON.parse(data) }),
      });
      if (res.ok) {
        setMessage("저장되었습니다.");
      } else {
        setMessage("저장에 실패했습니다.");
      }
    } catch {
      setMessage("JSON 형식이 올바르지 않습니다.");
    }
    setSaving(false);
  };

  if (!authenticated) {
    return (
      <div className="page-container max-w-sm mx-auto">
        <h1 className="section-title text-center">관리자 로그인</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호"
            className="w-full px-4 py-3 border border-church-border bg-white text-sm focus:outline-none focus:border-church-accent"
          />
          <button
            type="submit"
            className="w-full py-3 bg-church-primary text-white text-sm hover:bg-church-primary/80 transition-colors"
          >
            로그인
          </button>
          {message && <p className="text-sm text-red-500 text-center">{message}</p>}
        </form>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "bulletin", label: "주보" },
    { key: "reflections", label: "성찰과 말씀" },
    { key: "site", label: "사이트 정보" },
  ];

  const currentData = activeTab === "bulletin" ? bulletinData : activeTab === "reflections" ? reflectionsData : siteData;
  const setCurrentData = activeTab === "bulletin" ? setBulletinData : activeTab === "reflections" ? setReflectionsData : setSiteData;
  const fileName = activeTab === "bulletin" ? "bulletins" : activeTab === "reflections" ? "reflections" : "site";

  return (
    <div className="page-container">
      <h1 className="section-title">콘텐츠 관리</h1>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-church-border">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm transition-colors ${
              activeTab === tab.key
                ? "border-b-2 border-church-accent text-church-accent"
                : "text-church-secondary hover:text-church-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Editor */}
      <div className="space-y-4">
        <textarea
          value={currentData}
          onChange={(e) => setCurrentData(e.target.value)}
          className="w-full h-[500px] px-4 py-3 border border-church-border bg-white font-mono text-sm focus:outline-none focus:border-church-accent resize-y"
          spellCheck={false}
        />
        <div className="flex items-center justify-between">
          <p className="text-sm text-church-secondary">{message}</p>
          <button
            onClick={() => handleSave(fileName, currentData)}
            disabled={saving}
            className="px-6 py-2 bg-church-primary text-white text-sm hover:bg-church-primary/80 transition-colors disabled:opacity-50"
          >
            {saving ? "저장 중..." : "저장"}
          </button>
        </div>
      </div>

      {/* Guide */}
      <div className="mt-10 p-6 bg-warm-100 border border-church-border">
        <h3 className="font-medium text-sm mb-3">사용 안내</h3>
        <ul className="text-xs text-church-secondary space-y-1">
          <li>· JSON 형식으로 콘텐츠를 편집할 수 있습니다.</li>
          <li>· 주보: bulletins 배열에 새 항목을 추가하세요. 가장 최근 항목이 먼저 표시됩니다.</li>
          <li>· 성찰과 말씀: posts 배열에 새 글을 추가하세요. id는 고유해야 합니다.</li>
          <li>· 저장 후 사이트를 새로고침하면 변경사항이 반영됩니다.</li>
        </ul>
      </div>
    </div>
  );
}
