import { useActionState } from "react";
import ComponentHeader from "../../shared/components/ComponentHeader";
import { submitContact } from "../../shared/api";
import SubmitRegisterButton from "./SubmitButton";

export default function RegisterForm() {
    const [error, submitAction, isPending] = useActionState(async (previousState, formData) => {
        const response = await submitContact(formData)

        if (!response.ok || error) return alert('Error submiting form')

        return alert(`Form submiting + ${response.message}`)
    }, null)

    return (
        <section>
            <ComponentHeader title="02-actions forms" />
            <div className="demo-page__body">
                <form action={submitAction} style={{ ...formStyle, flexDirection: 'column' }}>
                    <label htmlFor="">Nombre</label>
                    <input type="name" name="name" style={inputStyle} />

                    <label htmlFor="">Email</label>
                    <input type="email" name="email" style={inputStyle} />

                    <label htmlFor="">Mensaje</label>
                    <input type="message" name="message" style={inputStyle} />
                    <SubmitRegisterButton />
                </form>
            </div>
        </section>
    )
}

const formStyle = { display: 'flex', gap: '1rem' }
const inputStyle = { height: '30px', borderRadius: '4px' }