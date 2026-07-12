import { useFormStatus } from "react-dom"

export default function SubmitRegisterButton() {
    const { pending } = useFormStatus()
    return <button disabled={pending} type="submit">Registrarme</button>
}