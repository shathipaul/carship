import { GoVideo } from 'react-icons/go';
import { LuPhoneCall } from 'react-icons/lu';
import { BiMessageDetail } from 'react-icons/bi';
export default function Navbar() {
    return (
        <nav className="bg-black bg-opacity-90 p-2 sticky top-0 z-50">
            <div className="container grid grid-cols-3">
                <div className="italic text-4xl letter-spacing">
                    carship
                </div>
                <div className="col-span-2 content-center flex items-center justify-end space-x-2">
                    <button ><GoVideo className="h-6 w-8" /></button>
                    <button ><LuPhoneCall className="h-6 w-8" /></button>
                    <button ><BiMessageDetail className="h-6 w-8" /></button>
                </div>
            </div>
        </nav>
    )
}