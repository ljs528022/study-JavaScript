// 댓글 모듈 만들기(replyService)
// 작성, 목록, 수정, 삭제
const replyService = (() => {
    // 작성
    const write = (reply) => {};

    // 목록
    const getList = (postId, callback, page = 1) => {
        if (callback) {
            callback();
        }
    };

    // 수정
    const update = (reply) => {};

    // 삭제
    const remove = (id) => {};

    return {
        write: write,
        getList: getList,
        update: update,
        remove: remove,
    };
})();
