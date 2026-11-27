import { useState } from "react";

function PageControl({page, setPage, totalPages}) {
  
    return (
        <div>
            <div className="flex justify-center items-center gap-4 my-8">

                {/* Previous button */}
                <button
                    onClick={() => setPage(prev => prev - 1)}
                    disabled={page === 1}
                    className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    Previous
                </button>

                {/* Current page */}
                <span className="font-semibold text-lg">
                    {page}
                </span>

                {/* Next button */}
                <button
                    onClick={() => setPage(prev => prev + 1)}
                    disabled={page === totalPages}
                    className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    Next
                </button>

            </div>
        </div>
    )
}

export default PageControl;