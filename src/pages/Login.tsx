import { 
  TextInput, 
  PasswordInput, 
  Button, 
  Paper, 
  Title, 
  Text, 
  Container, 
  Box, 
  Stack, 
  Center,
  rem
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useNavigate } from 'react-router-dom';
import {  ArrowRight, Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const navigate = useNavigate();

  const form = useForm({
    initialValues: { email: '', password: '' },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
    },
  });

  const handleLogin = (values: typeof form.values) => {
    if (values.email === "admin@nukebugs.com" && values.password === "nuke123") {
      localStorage.setItem('isNukeAuth', 'true');
      toast.success("Access Granted! ");
      navigate('/');
    } else {
      toast.error("Invalid Credentials!");
    }
  };

  return (
    <Box bg="#020617" h="100vh" py={rem(100)}>
      <Container size={420}>
        <Stack align="center" mb={40}>
          

          <Box ta="center">
            <Title order={1} c="white" fw={900} lts={rem(-1)}>
              NukeBugs <Text span c="blue.5" inherit>Ledger</Text>
            </Title>
            <Text c="dimmed" size="xs" fw={700} lts={rem(2)} tt="uppercase">
              Financial Command Center
            </Text>
          </Box>
        </Stack>

        <Paper 
          p={40} 
          radius="lg" 
          withBorder 
          bg="#0B1120"
          styles={{
            root: {
              borderColor: '#1E293B',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            }
          }}
        >
          <form onSubmit={form.onSubmit(handleLogin)}>
            <Stack gap="lg">
              <TextInput 
                label="Admin Email"
                placeholder="admin@nukebugs.com" 
                required 
                leftSection={<Mail size={16} />}
                {...form.getInputProps('email')}
                styles={{
                  input: { backgroundColor: '#020617', color: 'white', borderColor: '#1E293B' },
                  label: { color: '#94A3B8', fontSize: rem(10), fontWeight: 700, marginBottom: rem(5), textTransform: 'uppercase' }
                }}
              />
              
              <PasswordInput 
                label="Password"
                placeholder="••••••••" 
                required 
                leftSection={<Lock size={16} />}
                {...form.getInputProps('password')}
                styles={{
                  input: { backgroundColor: '#020617', color: 'white', borderColor: '#1E293B' },
                  label: { color: '#94A3B8', fontSize: rem(10), fontWeight: 700, marginBottom: rem(5), textTransform: 'uppercase' }
                }}
              />

              <Button 
                fullWidth 
                size="lg" 
                radius="md" 
                type="submit"
                variant="filled"
                color="blue"
                rightSection={<ArrowRight size={18} />}
                styles={{
                  root: {
                    backgroundColor: '#3B82F6',
                    height: rem(50),
                    fontWeight: 800,
                  }
                }}
              >
                Login
              </Button>
            </Stack>
          </form>
        </Paper>

        <Center mt={40}>
          <Text size="xs" c="dimmed" fw={600} lts={rem(1)}>
            © 2026 NUKEBUGS AGENCY
          </Text>
        </Center>
      </Container>
    </Box>
  );
};

export default LoginPage;