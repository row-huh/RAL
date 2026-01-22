"use client"

export default function Test() {
  function sendInput(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const value = formData.get("start")

    console.log("Input received:", value)
  }

  return (
    <form onSubmit={sendInput}>
      <label htmlFor="start">Start</label>
      <input id="start" name="start" type="text" />
      <button type="submit">Submit</button>
    </form>
  )
}
