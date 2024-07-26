import {Image, Modal} from '@/components/common'
import {IProfileModalProps} from './types'
import {cn} from '@/lib/utils'
import {FaPhoneAlt, FaUser} from 'react-icons/fa'
import {BsFillInfoCircleFill} from 'react-icons/bs'

export const ProfileModal = (props: IProfileModalProps) => {
  const active = true

  return (
    <Modal open={props.open} onOpenChange={props.onOpenChange} title="Profile">
      <div className="flex flex-col items-center gap-5">
        <div className="relative">
          <div className="w-[110px] h-[110px] rounded-full">
            <Image
              src="https://avatars.githubusercontent.com/u/72213815?v=4"
              alt="profile image"
              width={100}
              height={100}
              className="w-full h-full rounded-full"
            />
          </div>
          <div
            className={cn(
              'bg-gray-200 w-6 h-6 absolute bottom-[2px] right-1 rounded-full border-[3.5px] border-white dark:border-black',
              {'bg-green-500': active},
            )}
          />
        </div>
        <div className="flex flex-col items-center gap-1 w-full">
          <h3 className="font-bold text-2xl">Suxrob Abdumalikov</h3>
          <p className="text-gray-500">nimadir@gmail.com</p>
        </div>
      </div>
      <div className="flex flex-col items-start gap-3 mt-7">
        <div className="flex items-center gap-5">
          <FaPhoneAlt size={24} className="text-gray-400 dark:text-gray-600" />
          <div className="flex flex-col items-start">
            <h4 className="font-medium dark:text-gray-300">+998 99 870 78 89</h4>
            <p className="text-sm text-gray-600">Phone</p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <FaUser size={24} className="text-gray-400 dark:text-gray-600" />
          <div className="flex flex-col items-start">
            <h4 className="font-medium dark:text-gray-300">abdumalikovSuxrob</h4>
            <p className="text-sm text-gray-600">Username</p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <BsFillInfoCircleFill size={24} className="text-gray-400 dark:text-gray-600" />
          <div className="flex flex-col items-start">
            <h4 className="font-medium text-sm dark:text-gray-300">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error, minima.
            </h4>
            <p className="text-sm text-gray-600">Bio</p>
          </div>
        </div>
      </div>
    </Modal>
  )
}
