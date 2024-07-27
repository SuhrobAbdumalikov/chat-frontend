import {AlertModal, Avatar, PopOver} from '@/components/common'
import {IMenuProps} from './types'
import {cn} from '@/lib/utils'
import {MdModeEdit, MdOutlineDarkMode} from 'react-icons/md'
import {LiaSignOutAltSolid} from 'react-icons/lia'
import {HiOutlineUserCircle} from 'react-icons/hi2'
import {Switch} from '@/components/common/switch'
import {useEffect, useState} from 'react'
import {IoIosSunny} from 'react-icons/io'
import {ProfileModal} from '../profile-modal'
import {EditProfileModal} from '../edit-modal'

export const Menu = ({open, onOpenChange, trigger, contentClassName}: Partial<IMenuProps>) => {
  const [switchChecked, setSwitchChecked] = useState(localStorage.getItem('dark') === 'true')
  const [signOutOpen, setSignOutOpen] = useState(false)
  const [profileModalOpen, setProfileModalOpen] = useState(false)
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false)

  const handleOpenProfileModal = () => {
    setProfileModalOpen(profileModalOpen => !profileModalOpen)
  }

  const handleOpenEditProfileModal = () => {
    setEditProfileModalOpen(editProfileModalOpen => !editProfileModalOpen)
  }

  useEffect(() => {
    if (switchChecked) {
      document.querySelector('html')?.classList.add('dark')
      localStorage.setItem('dark', 'true')
    } else {
      document.querySelector('html')?.classList.remove('dark')
      localStorage.setItem('dark', 'false')
    }
  }, [switchChecked])

  return (
    <div>
      <PopOver
        contentClassName={cn('mt-5 ml-2 overflow-hidden', contentClassName)}
        onOpenChange={onOpenChange}
        open={open}
        trigger={trigger}
      >
        <div>
          <div className="flex items-center gap-3 mb-3 px-3 pt-2">
            <Avatar
              src="https://avatars.githubusercontent.com/u/72213815?v=4"
              fallback="SA"
              alt="profile avatar"
              isBig={false}
            />
            <p className="font-[700] text-[17px] mt-2">Suxrob Abdumalikov</p>
          </div>
          <div className="flex flex-col items-start">
            <button
              onClick={handleOpenProfileModal}
              className="flex items-center gap-3 bg-white dark:bg-transparent hover:bg-gray-300 hover:dark:bg-gray-800 py-4 px-3 w-full"
            >
              <HiOutlineUserCircle size={26} color="gray" />
              <p className="font-medium dark:text-gray-300">Profile</p>
            </button>
            <button
              onClick={handleOpenEditProfileModal}
              className="flex items-center gap-3 bg-white dark:bg-transparent hover:bg-gray-300 hover:dark:bg-gray-800 py-4 px-3 w-full"
            >
              <MdModeEdit size={24} color="gray" />
              <p className="font-medium dark:text-gray-300 ">Edit profile</p>
            </button>
            <div className="flex items-center justify-between bg-white dark:bg-transparent hover:bg-gray-300 hover:dark:bg-gray-800 py-4 px-3 w-full">
              <div className="flex items-center gap-3">
                {switchChecked ? <IoIosSunny size={26} color="gray" /> : <MdOutlineDarkMode size={26} color="gray" />}
                <p className="font-medium dark:text-gray-300">Dark Mode</p>
              </div>
              <Switch checked={switchChecked} onCheckedChange={setSwitchChecked} />
            </div>
            <button
              onClick={() => setSignOutOpen(true)}
              className="flex items-center gap-3 bg-white dark:bg-transparent hover:bg-gray-300 hover:dark:bg-gray-800 py-4 px-3 w-full"
            >
              <LiaSignOutAltSolid size={26} color="gray" />
              <p className="font-medium dark:text-gray-300">Sign out</p>
            </button>
          </div>
        </div>
      </PopOver>
      <AlertModal
        open={signOutOpen}
        onClose={() => setSignOutOpen(false)}
        title="Sign out"
        description="Are you sure you really want to sign out ?"
        cancelText="Cancel"
        actionText="Sign out"
      />
      <ProfileModal open={profileModalOpen} onOpenChange={handleOpenProfileModal} />
      <EditProfileModal open={editProfileModalOpen} onOpenChange={handleOpenEditProfileModal} />
    </div>
  )
}
