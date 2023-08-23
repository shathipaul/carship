import { GoVideo } from 'react-icons/go';
import { LuPhoneCall } from 'react-icons/lu';
import { BiMessageDetail } from 'react-icons/bi';
import Link from 'next/link';
import { rambla } from '@/pages';
export default function Navbar() {
    return (
        <nav className="bg-black bg-opacity-90 p-2 sticky top-0 z-50">
            <div className="container grid grid-cols-3 mx-auto">
                <div className={`${rambla.className} italic text-4xl letter-spacing font-custom`}>
                    carship
                </div>
                <div className="col-span-2 content-center flex items-center justify-end space-x-2">
                    <Link href={"#video"}>
                        <button ><GoVideo className="h-6 w-8" /></button>
                    </Link>
                    <Link href={"#phone"}>
                        <button ><LuPhoneCall className="h-6 w-8" /></button>
                    </Link>
                    <Link href={"#help"}>
                        <button ><BiMessageDetail className="h-6 w-8" /></button>
                    </Link>
                </div>
            </div>
        </nav>
    )
}