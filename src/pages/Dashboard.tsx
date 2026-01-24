import React, { useState } from "react";
import { 
  Container, Grid, Paper, Text, Group, Box, Stack, 
  TextInput, NumberInput, Button, Table, Badge, Center 
} from "@mantine/core";
import { ArrowDownLeft, ArrowUpRight, Wallet, Search, Plus } from "lucide-react";

const Dashboard = () => {
  const [type, setType] = useState<'IN' | 'OUT'>('IN');

  return (
    <Box style={{ background: '#080c17', minHeight: '100vh', paddingBottom: '50px', color: 'white' }}>
      
      <Container size="lg" py="xl">
        <Group justify="space-between">
          <Group gap="sm">
            <Box style={{ 
              background: '#0b1120', 
              width: '42px', 
              height: '42px', 
              borderRadius: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)'
            }}>
              <Text fw={900} size="xl" c="white">N</Text>
            </Box>
            <Box>
              <h1 style={{ fontSize: '20px', fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }}>
                NukeBugs Agency
              </h1>
              <Text size="10px" fw={700} c="dimmed" style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>
                Cash-Flow Ledger
              </Text>
            </Box>
          </Group>
        </Group>
      </Container>

      <Container size="lg">
        
        <Grid gutter="md" mb={40}>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper p="xl" radius="md" style={{ background: '#0b111e', border: '1px solid #1f2937' }}>
              <Group justify="space-between" mb="md">
                <Text size="10px" fw={800} c="dimmed" style={{ letterSpacing: '1.5px' }}>TOTAL INFLOW</Text>
                <ArrowDownLeft size={18} color="#10b981" />
              </Group>
              <Text fw={900} size="32px" c="#10b981">Rs 0</Text>
            </Paper>
          </Grid.Col>
          
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper p="xl" radius="md" style={{ background: '#0b111e', border: '1px solid #1f2937' }}>
              <Group justify="space-between" mb="md">
                <Text size="10px" fw={800} c="dimmed" style={{ letterSpacing: '1.5px' }}>TOTAL OUTFLOW</Text>
                <ArrowUpRight size={18} color="#ef4444" />
              </Group>
              <Text fw={900} size="32px" c="#ef4444">Rs 0</Text>
            </Paper>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper p="xl" radius="md" style={{ background: '#0b111e', border: '1px solid #1f2937' }}>
              <Group justify="space-between" mb="md">
                <Text size="10px" fw={800} c="dimmed" style={{ letterSpacing: '1.5px' }}>CURRENT BALANCE</Text>
                <Wallet size={18} color="#3b82f6" />
              </Group>
              <Text fw={900} size="32px" c="white">Rs 0</Text>
            </Paper>
          </Grid.Col>
        </Grid>

        <Paper p="xl" radius="md" mb={40} style={{ background: '#0b111e', border: '1px solid #1f2937' }}>
          <Group mb="xl">
            <Plus size={18} color="#3b82f6" />
            <Text fw={800} size="lg" c="white">Add Transaction</Text>
          </Group>

          <Group grow mb="xl" gap={0} style={{ border: '1px solid #1f2937', borderRadius: '12px', overflow: 'hidden' }}>
            <Button 
              variant={type === 'IN' ? 'filled' : 'subtle'} 
              color={type === 'IN' ? '#3c83f6' : 'gray'} 
              radius={0} 
              onClick={() => setType('IN')}
              leftSection={<ArrowDownLeft size={16}/>} 
              style={{ height: '50px' }}
            >
              Money In
            </Button>
            <Button 
              variant={type === 'OUT' ? 'filled' : 'subtle'} 
              color={type === 'OUT' ? '#3c83f6' : 'gray'} 
              radius={0} 
              onClick={() => setType('OUT')}
              leftSection={<ArrowUpRight size={16}/>} 
              style={{ height: '50px' }}
            >
              Money Out
            </Button>
          </Group>

          <Grid gutter="xl">
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput label="Transaction Title" placeholder="e.g., Project Advance" styles={inputStyles} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <NumberInput label="Amount (Rs)" hideControls placeholder="0" styles={inputStyles} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput label="Source / Project Name" placeholder="e.g., Client Name" styles={inputStyles} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput label="Date" type="date" styles={inputStyles} />
            </Grid.Col>
          </Grid>

          <Button fullWidth mt={40} size="lg" radius="md" style={{ background: '#3c83f6', fontWeight: 800 }}>
            Record Transaction
          </Button>
        </Paper>

        <Paper p="xl" radius="md" style={{ background: '#0b111e', border: '1px solid #1f2937' }}>
          <TextInput 
            leftSection={<Search size={16} color="#444" />} 
            placeholder="Search by project or description..." 
            mb="xl" 
            styles={inputStyles} 
          />

          <div style={{ overflowX: 'auto' }}>
            <Table verticalSpacing="md" style={{ color: '#999' }}>
              <Table.Thead>
                <tr style={{ borderColor: '#1f2937' }}>
                  <th style={{ color: '#555', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Date</th>
                  <th style={{ color: '#555', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Description</th>
                  <th style={{ color: '#555', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Source/Project</th>
                  <th style={{ color: '#555', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Type</th>
                  <th style={{ color: '#555', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'right' }}>Amount</th>
                </tr>
              </Table.Thead>
              <Table.Tbody>
                <Table.Tr>
                  <Table.Td colSpan={5} style={{ textAlign: 'center', padding: '100px 0' }}>
                    <Stack align="center" gap={5}>
                      <Text size="xs" c="dimmed" fw={600}>Your transaction history will appear here</Text>
                    </Stack>
                  </Table.Td>
                </Table.Tr>
              </Table.Tbody>
            </Table>
          </div>
        </Paper>

        <Center mt={60}>
          <Text size="10px" fw={700} c="dimmed" style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>
            Track every rupee • Built for NukeBugs Agency
          </Text>
        </Center>

      </Container>
    </Box>
  );
};

const inputStyles = {
  input: {
    backgroundColor: '#05070a',
    borderColor: '#1f2937',
    color: 'white',
    height: '50px',
    borderRadius: '12px',
    fontSize: '14px',
    '&:focus': { borderColor: '#3b82f6' }
  },
  label: {
    color: '#666',
    fontSize: '11px',
    fontWeight: 800,
    marginBottom: '8px',
    textTransform: 'uppercase' as any,
    letterSpacing: '0.5px'
  }
};

export default Dashboard;