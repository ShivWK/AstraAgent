import { useRouter, usePathname } from 'next/navigation';
import { CircleArrowLeft } from 'lucide-react';

function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  const backCLickHandler = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  if (pathname === '/') return null;

  return (
    <button
      className="hidden transition-all duration-100 active:scale-90 md:block"
      aria-label="back button"
      onClick={backCLickHandler}
    >
      <CircleArrowLeft className="size-6.5" strokeWidth={1.5} />
    </button>
  );
}

export default BackButton;
