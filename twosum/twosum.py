def twoSum(nums, target):
    found = {}

    for i, num in enumerate(nums):
        diff = target - num
        if diff in found:
            return [found[diff], i]
        found[num] = i

print(twoSum([2, 7, 11, 15], 9))
