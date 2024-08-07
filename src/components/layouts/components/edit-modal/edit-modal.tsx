import {Image, Input, Modal, Textarea, Uploader} from '@/components/common'
import {IEditProfileModalProps} from './types'
import {useState} from 'react'

export const EditProfileModal = ({open, onOpenChange}: IEditProfileModalProps) => {
  const [srcLink, setSrcLink] = useState<string>('')

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Edit Profile" contentClassName="h-[700px]">
      <div className="my-5 flex flex-col items-center justify-center gap-4">
        <div className="w-[100px] h-[100px] rounded-full">
          <Image
            src={srcLink || '/images/no-user-image.jpg'}
            alt="edit image"
            width={100}
            height={100}
            className="rounded-full object-cover w-full h-full"
          />
        </div>
        <Uploader type="link" onLinkChange={setSrcLink} />
        <div className="w-full flex flex-col items-start gap-3">
          <label className="w-full">
            <span className="block text-gray-500 mb-1 ml-3">Name</span>
            <Input inputClassName="border-2 w-full" placeholder="Enter your name" contentClassName="w-full" />
          </label>
          <label className="w-full">
            <span className="block text-gray-500 mb-1 ml-3">Phone</span>
            <Input inputClassName="border-2 w-full" placeholder="Enter your name" contentClassName="w-full" />
          </label>
          {/* <label className="w-full">
            <span className="block text-gray-500 mb-1 ml-3">Name</span>
            <Textarea value="" />
          </label> */}
        </div>
      </div>
    </Modal>
  )
}
