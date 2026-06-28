"use client";

import { useState, useEffect } from "react";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";
import { 
  Building, Users, Shield, Bell, Key, Palette, 
  Database, History, Save, Sparkles, CheckCircle2
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('company');
  const [apiKey, setApiKey] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Tải API key từ localStorage (nếu có)
    const savedKey = localStorage.getItem("GEMINI_API_KEY");
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleSaveApiKey = () => {
    localStorage.setItem("GEMINI_API_KEY", apiKey);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const settingSections = [
    { id: 'company', title: 'Công ty', icon: Building, description: 'Thông tin chung của doanh nghiệp' },
    { id: 'users', title: 'Người dùng', icon: Users, description: 'Quản lý tài khoản nhân viên' },
    { id: 'roles', title: 'Phân quyền', icon: Shield, description: 'Vai trò và quyền truy cập' },
    { id: 'notifications', title: 'Thông báo', icon: Bell, description: 'Cấu hình nhận thông báo' },
    { id: 'integrations', title: 'Tích hợp', icon: Key, description: 'API Keys và Dịch vụ ngoài' },
    { id: 'appearance', title: 'Giao diện', icon: Palette, description: 'Chủ đề và hiển thị' },
    { id: 'backup', title: 'Sao lưu', icon: Database, description: 'Quản lý dữ liệu hệ thống' },
    { id: 'audit', title: 'Nhật ký', icon: History, description: 'Lịch sử hoạt động' },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Cài Đặt Hệ Thống</h1>
          <p className="text-muted-foreground">
            Quản lý cấu hình toàn diện cho Business OS.
          </p>
        </div>
        <Button onClick={activeTab === 'integrations' ? handleSaveApiKey : undefined}>
          <Save className="h-4 w-4 mr-2" />
          {isSaved ? "Đã lưu!" : "Lưu thay đổi"}
        </Button>
      </div>

      <div className="grid md:grid-cols-[250px_1fr] gap-8 mt-4">
        {/* Settings Navigation */}
        <div className="flex flex-col gap-1">
          {settingSections.map((section) => {
            const isActive = activeTab === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
                  isActive 
                    ? 'bg-primary/10 text-primary' 
                    : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                <section.icon className="h-5 w-5" />
                {section.title}
              </button>
            );
          })}
        </div>

        {/* Active Section Content */}
        <div className="flex flex-col gap-6">
          {activeTab === 'company' && (
            <>
              <GlassCard className="p-6">
                <h2 className="text-xl font-semibold mb-6">Thông tin Công ty</h2>
                <div className="grid gap-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Tên công ty</label>
                      <input 
                        type="text" 
                        defaultValue="TechCorp Vietnam"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Mã số thuế</label>
                      <input 
                        type="text" 
                        defaultValue="0123456789"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Địa chỉ trụ sở</label>
                    <input 
                      type="text" 
                      defaultValue="123 Đường Công Nghệ, Quận 1, TP. Hồ Chí Minh"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email liên hệ</label>
                      <input 
                        type="email" 
                        defaultValue="contact@techcorp.vn"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Số điện thoại</label>
                      <input 
                        type="tel" 
                        defaultValue="1900 1234"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <h2 className="text-xl font-semibold mb-6">Định dạng & Tiêu chuẩn</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Đồng tiền mặc định</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <option>VND - Việt Nam Đồng</option>
                      <option>USD - US Dollar</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Múi giờ</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <option>(GMT+07:00) Bangkok, Hanoi, Jakarta</option>
                      <option>(GMT+00:00) UTC</option>
                    </select>
                  </div>
                </div>
              </GlassCard>
            </>
          )}

          {activeTab === 'integrations' && (
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Google Gemini AI</h2>
                  <p className="text-sm text-muted-foreground">Tích hợp trí tuệ nhân tạo vào Business OS</p>
                </div>
              </div>
              
              <div className="space-y-4 max-w-2xl">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Gemini API Key</label>
                  <input 
                    type="password" 
                    placeholder="Nhập API Key bắt đầu bằng AIzaSy..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    API key sẽ được lưu ở Local Storage trên trình duyệt của bạn và dùng trực tiếp để gọi Google API.
                  </p>
                </div>
                
                <div className="flex items-center gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg text-sm text-primary">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Cần API Key để sử dụng tính năng Trợ lý AI (Copilot) góc dưới màn hình.</span>
                </div>
              </div>
            </GlassCard>
          )}

          {activeTab !== 'company' && activeTab !== 'integrations' && (
            <GlassCard className="p-12 flex flex-col items-center justify-center text-center text-muted-foreground border-dashed">
              <h3 className="text-lg font-medium mb-2">Tính năng đang phát triển</h3>
              <p className="text-sm">Phân hệ này đang được xây dựng trong Giai đoạn 2.</p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}
