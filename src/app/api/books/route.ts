// books 도서 정보 처리하는 API 구성.... 

// [API 엔드 포인트 설계]
//  메서드      URL                    역할              응답코드
//  GET       /api/books        전체 도서 목록 반환        200
//  POST      /api/books        새 도서 생성              201 Created            
//  GET       /api/books/:id    도서 상세 반환            200/404
//  DELETE    /api/books/:id    도서 삭제                 200/401/404