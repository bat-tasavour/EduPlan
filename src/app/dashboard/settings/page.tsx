'use client';

import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useChildStore } from '@/store/childStore';
import { useExpenseStore } from '@/store/expenseStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { toast } from 'sonner';
import { User, Mail, Globe, Save, Shield, Download, Lock, KeyRound } from 'lucide-react';
import * as XLSX from 'xlsx';

export default function SettingsPage() {
  const { user, setUser } = useAuthStore();
  const { children } = useChildStore();
  const { expenses } = useExpenseStore();

  // Profile State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currency, setCurrency] = useState(user?.currency || 'INR');
  
  // Password State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);

  const handleDownloadWorkspace = () => {
    try {
      const workbook = XLSX.utils.book_new();
      
      // Expenses Sheet
      const expensesData = expenses.map(e => ({
        Category: e.category,
        Amount: e.amount,
        'Due Date': new Date(e.dueDate).toLocaleDateString(),
        Status: e.paid ? 'Paid' : 'Pending',
        Note: e.note || '',
        'Created At': new Date(e.createdAt).toLocaleDateString()
      }));
      const expensesWS = XLSX.utils.json_to_sheet(expensesData);
      XLSX.utils.book_append_sheet(workbook, expensesWS, "Expenses");

      // Children Sheet
      const childrenData = children.map(c => ({
        Name: c.name,
        School: c.schoolName || '',
        Class: c.class || ''
      }));
      const childrenWS = XLSX.utils.json_to_sheet(childrenData);
      XLSX.utils.book_append_sheet(workbook, childrenWS, "Children");

      // Profile Sheet
      const profileData = [{
        Name: user?.name,
        Email: user?.email,
        Currency: user?.currency,
        'Export Date': new Date().toLocaleString()
      }];
      const profileWS = XLSX.utils.json_to_sheet(profileData);
      XLSX.utils.book_append_sheet(workbook, profileWS, "Profile Summary");

      XLSX.writeFile(workbook, `eduplan-workspace-${new Date().toISOString().split('T')[0]}.xlsx`);
      toast.success('Workspace exported as Excel');
    } catch (error) {
      toast.error('Failed to generate Excel file');
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/update', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, currency }),
      });
      const data = await res.json();
      if (res.ok) {
        setUser({ ...user!, name, email, currency });
        toast.success('Profile updated successfully');
      } else {
        toast.error(data.error || 'Update failed');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setIsPasswordLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Password updated successfully');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        toast.error(data.error || 'Password reset failed');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setIsPasswordLoading(false);
    }
  };

  return (
    <div className="space-y-12 max-w-4xl pb-20">
      <div>
        <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">Personalization</h2>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
          Settings & Identity
        </h1>
        <p className="text-slate-500 font-medium mt-2">
          Manage your account preferences and regional configurations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-12">
          {/* Public Profile */}
          <Card className="rounded-[2.5rem] border-slate-200/60 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 pb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-primary">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-slate-900">Public Profile</CardTitle>
                  <CardDescription className="font-medium text-slate-500">How you appear in your workspace.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</Label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="pl-11 h-12 rounded-2xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all font-bold"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</Label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-11 h-12 rounded-2xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all font-bold"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Regional Currency</Label>
                    <div className="relative group">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 z-10" />
                      <Select value={currency} onValueChange={(val) => val && setCurrency(val)}>
                        <SelectTrigger className="pl-11 h-12 rounded-2xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all font-bold">
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl">
                          <SelectItem value="INR">Indian Rupee (₹)</SelectItem>
                          <SelectItem value="USD">US Dollar ($)</SelectItem>
                          <SelectItem value="EUR">Euro (€)</SelectItem>
                          <SelectItem value="GBP">British Pound (£)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <Button type="submit" disabled={isLoading} className="h-12 px-8 rounded-2xl font-black gap-2 shadow-xl shadow-primary/20">
                    {isLoading ? 'Saving...' : <><Save className="h-4 w-4" /> Save Preferences</>}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Reset Password */}
          <Card className="rounded-[2.5rem] border-slate-200/60 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 pb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-indigo-600">
                  <Lock className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-slate-900">Reset Password</CardTitle>
                  <CardDescription className="font-medium text-slate-500">Secure your account with a new password.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleResetPassword} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="current" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Current Password</Label>
                  <div className="relative group">
                    <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                    <Input
                      id="current"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="pl-11 h-12 rounded-2xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all font-bold"
                      required
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="new" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">New Password</Label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                      <Input
                        id="new"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="pl-11 h-12 rounded-2xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all font-bold"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Confirm Password</Label>
                    <div className="relative group">
                      <Shield className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                      <Input
                        id="confirm"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="pl-11 h-12 rounded-2xl bg-slate-50/50 border-slate-200 focus:bg-white transition-all font-bold"
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <Button type="submit" disabled={isPasswordLoading} variant="outline" className="h-12 px-8 rounded-2xl font-black gap-2 border-slate-200 hover:bg-slate-50 transition-all">
                    {isPasswordLoading ? 'Updating...' : 'Change Password'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-2xl">
            <div className="absolute -right-4 -top-4 h-24 w-24 bg-primary/20 rounded-full blur-2xl transition-all duration-500" />
            <h4 className="font-black text-xl mb-4 relative z-10">Data Portability</h4>
            <p className="text-slate-400 text-sm font-medium mb-8 relative z-10 leading-relaxed">
              Export your entire educational investment plan as an industry-standard Excel (.xlsx) file at any time.
            </p>
            <Button 
              variant="ghost" 
              onClick={handleDownloadWorkspace}
              className="w-full justify-start h-14 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 hover:bg-white/10 hover:text-white transition-all relative z-10 group/btn"
            >
              <Download className="mr-3 h-4 w-4 group-hover/btn:translate-y-0.5 transition-transform" />
              Download Excel Workspace
            </Button>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-indigo-50/50 border border-indigo-100 flex flex-col items-center text-center">
            <Shield className="h-10 w-10 text-primary mb-4" />
            <h4 className="font-black text-slate-900 mb-2">Privacy doctrine</h4>
            <p className="text-xs text-slate-500 font-bold leading-relaxed uppercase tracking-widest">
              Zero sale commit. <br /> Verifiable ethics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
