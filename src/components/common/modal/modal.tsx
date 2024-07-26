import {Dialog, DialogContent, DialogHeader, DialogTitle} from '@/components/ui/dialog'
import {IModalProps} from './types'
import {cn} from '@/lib/utils'

export const Modal = (props: Partial<IModalProps>) => {
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent className={cn('h-[500px]', props.contentClassName)}>
        {props.title && (
          <DialogHeader>
            <DialogTitle className="text-2xl">{props.title}</DialogTitle>
          </DialogHeader>
        )}
        {props.children}
      </DialogContent>
    </Dialog>
  )
}
