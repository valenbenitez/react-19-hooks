import { use } from 'react'
import { getUser } from '../../shared/api'
import ComponentHeader from '../../shared/components/ComponentHeader'

type UseDemoProps = {
  userId: string
}

export default function UseDemo({ userId }: UseDemoProps) {
  const user = use(getUser(userId))

  return (
    <section className="demo-page">
      <ComponentHeader title='01 - use hook' />

      <div className="demo-page__body">
        <h2>{user.name}</h2>
        <p>{user.email}</p>
      </div>
    </section>
  )
}
