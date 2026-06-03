export default function Footer() {
  return (
    <footer className="bg-plum flex text-white justify-between px-32">
      <div className="flex flex-col py-6">
        <span className="font-sans leading-none font-small-caps text-xl">
          Danny and Cassie Posadas
        </span>
        <span className="font-sans leading-none font-small-caps tracking-wider">
          Conway, Arkansas
        </span>
        <span className="font-sans leading-none font-small-caps tracking-wider">
          info@email.com
        </span>
      </div>
      <div className="py-6 font-sans font-light text-sm">
        Website built by andrew-posadas.dev
      </div>
    </footer>
  );
}
