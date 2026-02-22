interface Props{
    quota:any
}

export default function QuotaCard({quota}:Props){
    return (
        <div className="p-6 bg-white shadow-md rounded max-w-lg text-center">
            <p className="text-lg italic">{quota}</p>

        </div>
    );
}