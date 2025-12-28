import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/atom/pagination";
  
  

export function TablePagination({
pageIndex,
pageCount,
canPreviousPage,
canNextPage,
previousPage,
nextPage,
gotoPage,
pagesToShow, // no of pages to display at once
}: PaginationProps) {
    const startPage = Math.max(0, pageIndex - Math.floor(pagesToShow / 2));
    const endPage = Math.min(pageCount - 1, startPage + pagesToShow - 1);
  
    const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i); // Create an array with page numbers

return (
    <Pagination>
    <PaginationContent>
        <PaginationItem>
        <PaginationPrevious 
            onClick={canPreviousPage ? previousPage : undefined} 
            className={!canPreviousPage ? 'disabled' : ''}
        />        
        </PaginationItem>

        {/* Show first page and ellipsis if needed */}
        {startPage > 0 && (
          <>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => gotoPage(0)}>
                1
              </PaginationLink>
            </PaginationItem>
            {startPage > 1 && <PaginationEllipsis />}
          </>
        )}

        {/* Render dynamically visible pages */}
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href="#"
              onClick={() => gotoPage(page)}
              isActive={pageIndex === page}
            >
              {page + 1}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* Show ellipsis and last page if needed */}
        {endPage < pageCount - 1 && (
          <>
            {endPage < pageCount - 2 && <PaginationEllipsis />}
            <PaginationItem>
              <PaginationLink href="#" onClick={() => gotoPage(pageCount - 1)}>
                {pageCount}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem>
        <PaginationNext 
            onClick={canNextPage ? nextPage : undefined} 
            className={!canNextPage ? 'disabled' : ''}
        />
        </PaginationItem>
    </PaginationContent>
    </Pagination>
);
}
