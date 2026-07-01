var addTwoNumbers = function(l1, l2) {
    let ref = new ListNode(0); 
    let current = ref;         
    let overflow = 0;              

    while (l1 !== null || l2 !== null || overflow > 0) {
        let sum = overflow;
        if (l1 !== null) {
            sum += l1.val;
            l1 = l1.next;
        }
        if (l2 !== null) {
            sum += l2.val;
            l2 = l2.next;
        }
        overflow = Math.floor(sum / 10);
        current.next = new ListNode(sum % 10);
        current = current.next;
    }
    return ref.next
};
