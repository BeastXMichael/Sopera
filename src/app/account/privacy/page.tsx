
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PrivacySettingsPage() {
    const router = useRouter();
    const { toast } = useToast();

    const [isPrivate, setIsPrivate] = useState(false);
    const [showActivity, setShowActivity] = useState(true);
    const [allowDm, setAllowDm] = useState(true);

    const handleSave = () => {
        toast({
            title: "Settings Saved",
            description: "Your privacy settings have been updated."
        });
        router.push('/account');
    }

  return (
    <div className="container mx-auto max-w-2xl py-8">
        <div className="relative flex items-center justify-center mb-8">
            <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-2xl font-bold text-center">Privacy & Security</h1>
        </div>
      <Card>
          <CardHeader>
              <CardTitle>Account Privacy Settings</CardTitle>
              <CardDescription>Control the information you share.</CardDescription>
          </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-4">
            <div className="space-y-1">
                <Label htmlFor="private-account" className="font-medium">Private Account</Label>
                <p className="text-xs text-muted-foreground">If enabled, only your followers can see your activity.</p>
            </div>
            <Switch id="private-account" checked={isPrivate} onCheckedChange={setIsPrivate} />
          </div>
          <div className="flex items-center justify-between space-x-4">
            <div className="space-y-1">
                <Label htmlFor="show-activity" className="font-medium">Show Activity Status</Label>
                <p className="text-xs text-muted-foreground">Allow accounts you follow to see when you're active.</p>
            </div>
            <Switch id="show-activity" checked={showActivity} onCheckedChange={setShowActivity} />
          </div>
           <div className="flex items-center justify-between space-x-4">
            <div className="space-y-1">
                <Label htmlFor="allow-dm" className="font-medium">Allow Direct Messages</Label>
                <p className="text-xs text-muted-foreground">Control who can send you direct messages.</p>
            </div>
            <Switch id="allow-dm" checked={allowDm} onCheckedChange={setAllowDm} />
          </div>
          <div className="flex items-center justify-between space-x-4 pt-4 border-t">
            <div className="space-y-1">
                <Label className="font-medium">Two-Factor Authentication</Label>
                <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-end gap-4 mt-8">
            <Button variant="outline" onClick={() => router.back()}>
                Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
        </div>
    </div>
  );
}
