import { createTheme, type MantineColorsTuple } from '@mantine/core';

const myColor: MantineColorsTuple = [
  '#e0fbff', '#cbf2ff', '#9ae2ff', '#64d2ff', '#3cc5ff', 
  '#25bcff', '#11b8ff', '#00a1e5', '#008fce', '#007cb6'
];

export const theme = createTheme({
  primaryColor: 'blue',
  primaryShade: 6,
  fontFamily: 'Inter, sans-serif',
  colors: {
    blue: myColor,
  },
});