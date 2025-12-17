import { Box, Input, Center } from '@chakra-ui/react'
import { Header } from './Header'
import { CustomButton } from './CustomButton'
import { login } from '../services/login'

export const Card = () => {
  return (
    <Box backgroundColor="#FFFFFF" borderRadius="25px" padding="15px">
      <Header />
      <Input placeholder="email" marginTop="10px" />
      <Input placeholder="password" marginTop="10px" />
      <Center>
        <CustomButton onClick={login} label="Entrar" />
      </Center>
    </Box>
  )
}
