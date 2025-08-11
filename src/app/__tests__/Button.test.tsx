import { render, screen } from '@testing-library/react'
import {Button} from "@shared/ui/Button/Button";


describe('Button', () => {
    it('renders with children', () => {
        render(<Button>Click me</Button>)
        expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
    })
})