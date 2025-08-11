// import type { Preview } from '@storybook/react'
import '../src/app/globals.css'
import {Preview} from "@storybook/react";


const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    actions: { argTypesRegex: '^on.*' },
    layout: 'centered',
  },
}
export default preview