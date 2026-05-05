'use client'
import { useApp } from '@/lib/store'
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Upload } from 'lucide-react'
import { toast } from 'sonner'

export default function ProfilePage() {
  const { data, updateProfile } = useApp()
  const [avatar, setAvatar] = useState('')
  const { register, handleSubmit, reset } = useForm()
  const { register: regPwd, handleSubmit: handlePwd, watch: watchPwd, formState: { errors: pwdErrors }, reset: resetPwd } = useForm()

  useEffect(() => {
    if (data.profile) {
      reset({ name: data.profile.name, email: data.profile.email, phone: data.profile.phone, role: data.profile.role || 'Admin' })
      setAvatar(data.profile.avatar || '')
    }
  }, [data.profile, reset])

  const onAvatar = (e) => {
    const f = e.target.files?.[0]; if (!f) return
    const r = new FileReader()
    r.onload = () => setAvatar(r.result)
    r.readAsDataURL(f)
  }

  const onSave = (vals) => {
    updateProfile({ ...vals, avatar })
    toast.success('Profile updated')
  }

  const onChangePwd = (vals) => {
    if (vals.current !== data.profile.password) {
      toast.error('Current password is incorrect')
      return
    }
    if (vals.next !== vals.confirm) {
      toast.error('Passwords do not match')
      return
    }
    updateProfile({ password: vals.next })
    toast.success('Password changed!')
    resetPwd()
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Profile Information</h2>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold overflow-hidden">
            {avatar ? <img src={avatar} alt="" className="w-full h-full object-cover" /> : (data.profile?.name || 'A')[0]}
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">
            <Upload className="h-4 w-4" /> Upload Avatar
            <input type="file" accept="image/*" onChange={onAvatar} className="hidden" />
          </label>
        </div>
        <form onSubmit={handleSubmit(onSave)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Display Name</label>
            <input {...register('name', { required: true })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" {...register('email', { required: true })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input {...register('phone')} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Role</label>
            <input {...register('role')} disabled className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 text-sm cursor-not-allowed" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">Save Changes</button>
          </div>
        </form>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Change Password</h2>
        <form onSubmit={handlePwd(onChangePwd)} className="space-y-3 max-w-md">
          <div>
            <label className="block text-sm font-medium mb-1">Current Password</label>
            <input type="password" {...regPwd('current', { required: true })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            {pwdErrors.current && <p className="text-xs text-red-500 mt-1">Required</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">New Password</label>
            <input type="password" {...regPwd('next', { required: true, minLength: 6 })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            {pwdErrors.next && <p className="text-xs text-red-500 mt-1">Min 6 characters</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Confirm Password</label>
            <input type="password" {...regPwd('confirm', { required: true, validate: v => v === watchPwd('next') || 'Passwords must match' })} className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-sm" />
            {pwdErrors.confirm && <p className="text-xs text-red-500 mt-1">{pwdErrors.confirm.message || 'Required'}</p>}
          </div>
          <button type="submit" className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">Update Password</button>
        </form>
        <p className="text-xs text-gray-500 mt-3">Tip: default password is <code className="bg-gray-100 dark:bg-gray-800 px-1">admin123</code></p>
      </div>
    </div>
  )
}
