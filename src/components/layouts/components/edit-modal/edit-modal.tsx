import {Image, Modal, Uploader} from '@/components/common'
import {IEditProfileModalProps} from './types'
import {useState} from 'react'

export const EditProfileModal = ({open, onOpenChange}: IEditProfileModalProps) => {
  const [srcLink, setSrcLink] = useState<string>('')

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Edit Profile">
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
      </div>
    </Modal>
  )
}
