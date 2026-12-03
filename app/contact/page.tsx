export default function ContactPage() {
  return (
    <>
      <p>
        Ready to bring your visionary projects to life? Send me a message and
        let&apos;s discuss.
      </p>
      <form
        action="https://api.web3forms.com/submit"
        method="POST"
        className="space-y-2"
      >
        <input
          type="hidden"
          name="access_key"
          value={
            process.env.VITE_WEB3FORMS_ACCESS_KEY ??
            "d2385d38-1915-4f97-99d2-bd4fcd5efa80"
          }
        />
        <input
          type="hidden"
          name="subject"
          value="New message from aldrinjariel.dev"
        />
        <input type="hidden" name="from_name" value="aldrinjariel.dev" />
        <label className="block">
          Name
          <input
            type="text"
            name="name"
            required
            className="mt-0.5 block w-full border-2 border-black px-2 py-1 bg-white"
          />
        </label>
        <label className="block">
          Email
          <input
            type="email"
            name="email"
            required
            className="mt-0.5 block w-full border-2 border-black px-2 py-1 bg-white"
          />
        </label>
        <label className="block">
          Message
          <textarea
            name="message"
            rows={4}
            required
            className="mt-0.5 block w-full border-2 border-black px-2 py-1 bg-white"
          />
        </label>
        <button
          type="submit"
          className="w-full bg-[#0000ee] text-white py-1.5 cursor-pointer"
        >
          Send
        </button>
      </form>
    </>
  );
}
