import '@mantine/core/styles.css';
import 'mantine-datatable/styles.css';
import '@mantine/dates/styles.css';

import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';
import './layout.css';
import React from 'react';
import { theme } from '../theme';

dayjs.extend(customParseFormat)

export const metadata = {
  title: 'Mantine Next.js template',
  description: 'I am using Mantine with Next.js!',
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <link rel="shortcut icon" href="/favicon.svg" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body>
        <MantineProvider theme={theme}>{children}</MantineProvider>
      </body>
    </html>
  );
}
