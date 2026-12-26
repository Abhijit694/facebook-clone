/**
 * Pagination - Displays page navigation buttons
 * 
 * Props it receives:
 * - currentPage: Which page we're on now
 * - hasMore: Are there more pages?
 * - totalItems: Total number of items
 * - onPageChange: Function to call when user clicks a page number
 * - onNext: Function to call when user clicks "Next"
 * - onPrev: Function to call when user clicks "Previous"
 */


const Pagination = ({
    currentPage,
    hasMore,
    totalItems,
    onPageChange,
    onNext,
    onPrev
}) => {

    // Don't show anything if there is nothing to show
    if(totalItems === 0){
        return null
    }

    return (
        <div className="flex items-center justify-center space-x-4 mt-8">

            {/* Previous button */}
            <button
                onClick={onPrev}
                disabled={currentPage === 1}    // disabled if on first page
                className={`
                        px-4 py-2 rounded-lg font-medium transition-colors
                        ${currentPage === 1 
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"    // disabled style
                            : "bg-blue-500 text-white hover:bg-blue-600"      // enabled style
                        }
                    `}
            >
                ← Previous
            </button>

            {/* Current page info */}
            <span className="text-gray-600 font-medium">
                Page {currentPage}
            </span>

            {/* Next page button */}
            <button
                onClick={onNext}
                disabled={!hasMore}
                className={`
                        px-4 py-2 rounded-lg font-medium transition-colors
                        ${!hasMore
                            ? "bg-gray-200 text gray-400 cursor-not-allowed"    // disabled style
                            : "bg-blue-500 text-white hover:bg-blue-600"    // enabled style
                        }
                    `}
            >
                Next →
            </button>
        </div>
    )
}

export default Pagination