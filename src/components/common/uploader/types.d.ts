type uploaderType = 'file' | 'link' | 'form-data'

export interface IUploaderProps {
  type: uploaderType
  onFileChange?: (file: File) => void
  onLinkChange?: (link: string) => void
  onFormDataChange?: (formData: FormData) => void
}
