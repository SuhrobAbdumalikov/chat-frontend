import {MdOutlineCloudUpload} from 'react-icons/md'
import {IUploaderProps} from './types'

export const Uploader = ({onFileChange, onLinkChange, type, onFormDataChange}: IUploaderProps) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]

    if (selectedFile) {
      onFileChange!(selectedFile)
    }
  }

  const handleChangeFileToLink = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]

    if (selectedFile) {
      const fileUrl = URL.createObjectURL(selectedFile)
      onLinkChange!(fileUrl)
      console.log(fileUrl)
    }
  }

  const handleChangeFileToFormData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]

    if (selectedFile) {
      const formData = new FormData()
      formData.append('file', selectedFile)
      onFormDataChange!(formData)
    }
  }

  return (
    <div className="flex items-center justify-center border-2 rounded-md w-full">
      <label
        htmlFor="uploader"
        className="w-full h-full py-2 text-gray-400 dark:text-gray-500 px-3 flex cursor-pointer items-center justify-center gap-2"
      >
        <MdOutlineCloudUpload size={23} className="text-gray-400 dark:text-gray-500" />
        Upload
      </label>
      <input
        id="uploader"
        type="file"
        hidden
        onChange={
          type === 'form-data'
            ? handleChangeFileToFormData
            : type === 'link'
            ? handleChangeFileToLink
            : type === 'file'
            ? handleFileChange
            : undefined
        }
      />
    </div>
  )
}
