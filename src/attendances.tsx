import './App.css'
import { 
   useReactTable,
   getCoreRowModel,
   getPaginationRowModel,
   getSortedRowModel
} from '@tanstack/react-table';

/*   const tableInstance = useReactTable({
     columns,
     data,
     getCoreRowModel: getCoreRowModel(),
     getPaginationRowModel: getPaginationRowModel(),
     getSortedRowModel: getSortedRowModel(), //order doesn't matter anymore!
     // etc.
   }); */

function Attendance() {

    return (
        <>
            <div className='attendances'>
                
            </div>
        </>
    )
}

export default Attendance
