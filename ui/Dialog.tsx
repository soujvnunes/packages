import { Root } from '@radix-ui/react-dialog'
type DialogProps = Omit<React.ComponentProps<typeof Root>, 'open' | 'defaultOpen' | 'modal'>
export const Dialog = (props: DialogProps) => <Root {...props} open modal />
