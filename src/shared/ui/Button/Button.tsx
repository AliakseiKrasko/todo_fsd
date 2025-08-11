'use client'
import { ButtonHTMLAttributes } from 'react'

export type BtnProps = ButtonHTMLAttributes<HTMLButtonElement>

export function Button(props: BtnProps) {
    const { className = '', ...rest } = props
    return (
        <button
            className={`px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 ${className}`}
            {...rest}
        />
    )
}
