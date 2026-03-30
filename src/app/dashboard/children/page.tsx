'use client';

import { useEffect } from 'react';
import { useChildStore } from '@/store/childStore';
import { AddChildModal } from '../components/AddChildModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, School, GraduationCap } from 'lucide-react';

export default function ChildrenPage() {
  const { children, fetchChildren, isLoading } = useChildStore();

  useEffect(() => {
    fetchChildren();
  }, [fetchChildren]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Children</h1>
          <p className="text-slate-500 mt-1">Manage and track specific plans for each child.</p>
        </div>
        <AddChildModal />
      </div>

      {isLoading && children.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 w-full bg-slate-100 animate-pulse rounded-3xl" />
          ))}
        </div>
      ) : children.length === 0 ? (
        <div className="py-20 text-center bg-white border border-slate-200 border-dashed rounded-[32px]">
          <div className="mx-auto w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
            <User className="h-8 w-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No children added</h3>
          <p className="text-slate-500 max-w-xs mx-auto mt-1">
            Add your children to categorize education expenses more effectively.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {children.map((child) => (
            <Card key={child._id} className="rounded-[32px] border-slate-200 shadow-sm overflow-hidden bg-white hover:shadow-md transition-all group">
              <CardHeader className="bg-slate-50 pb-4">
                <div className="flex justify-between items-start">
                  <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
                    {child.name[0]}
                  </div>
                  <div className="p-2 rounded-xl bg-white border border-slate-200">
                    <GraduationCap className="h-4 w-4 text-slate-400" />
                  </div>
                </div>
                <CardTitle className="text-xl font-bold text-slate-900 mt-4">{child.name}</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="flex items-center gap-3 text-slate-600">
                  <School className="h-4 w-4 text-slate-400" />
                  <span className="text-sm font-medium">{child.schoolName || 'Not specified'}</span>
                </div>
                {child.class && (
                  <div className="flex items-center gap-3 text-slate-600">
                    <span className="h-4 w-4 flex items-center justify-center text-[10px] font-bold bg-slate-100 rounded text-slate-500">CL</span>
                    <span className="text-sm font-medium">Class: {child.class}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
