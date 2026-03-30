'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useChildStore } from '@/store/childStore';
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';

export function AddChildModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [childClass, setChildClass] = useState('');
  const { addChild, isLoading } = useChildStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      toast.error('Name is required');
      return;
    }

    try {
      await addChild({ name, schoolName, class: childClass });
      toast.success('Child added successfully');
      setOpen(false);
      setName('');
      setSchoolName('');
      setChildClass('');
    } catch (error) {
      toast.error('Failed to add child');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" className="rounded-xl border-slate-200 transition-all hover:bg-slate-50" />}>
        <UserPlus className="mr-2 h-4 w-4" /> Add Child
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] rounded-[32px] border-none shadow-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Add Child</DialogTitle>
            <DialogDescription className="text-slate-500">
              Create a profile for your child.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="Child's Name"
                className="h-11 rounded-xl bg-slate-50 border-slate-200 focus:ring-primary/20"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="school" className="text-sm font-bold text-slate-700 ml-1">
                School Name
              </Label>
              <Input
                id="school"
                placeholder="e.g. Green Valley High"
                className="h-11 rounded-xl bg-slate-50 border-slate-200 focus:ring-primary/20"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="class" className="text-sm font-bold text-slate-700 ml-1">
                Grade / Class
              </Label>
              <Input
                id="class"
                placeholder="e.g. 5th Grade"
                className="h-11 rounded-xl bg-slate-50 border-slate-200 focus:ring-primary/20"
                value={childClass}
                onChange={(e) => setChildClass(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="pt-2">
            <Button type="submit" className="w-full h-12 rounded-xl text-base font-bold" disabled={isLoading}>
              {isLoading ? 'Saving...' : 'Save Profile'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
