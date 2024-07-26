import {Modal} from '@/components/common'
import {IEditProfileModalProps} from './types'

export const EditProfileModal = ({open, onOpenChange}: IEditProfileModalProps) => {
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      edit
    </Modal>
  )
}
