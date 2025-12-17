import { Button } from '@chakra-ui/react'

interface CustomButtonProps {
  onClick: () => void
  label: string
}

export const CustomButton = ({ onClick, label }: CustomButtonProps) => {
  return (
    <Button
      onClick={onClick}
      colorScheme="teal"
      size="sm"
      width="100%"
      marginTop="5px"
    >
      {label}
    </Button>
  )
}
