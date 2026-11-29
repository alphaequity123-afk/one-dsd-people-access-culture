"""Who guides each lesson.

Owner rule, 2026-11-28: the two guiding voices in a lesson are always a mixed pair. Kelly and John never
lead a lesson together (that pairing is for certain podcasts only). The pairs rotate so all eight cast
members guide across a course, and a lesson's guides are never also the two people in its scene.
"""
NAMES = {1: 'Brian', 2: 'LaToya', 3: 'Kelly', 4: 'John', 5: 'Susan', 6: 'Robert', 7: 'Takoda', 8: 'Noor'}
# (the one who explains, the one who asks)
PAIRS = [(2, 4), (7, 5), (3, 1), (8, 6), (1, 8), (5, 2), (6, 3), (4, 7)]


def hosts(course_number, lesson_number, taken=(), seen=(), used=()):
    """The guiding pair for a lesson.

    Skips any pair that shares a cast member with the lesson's scene. Among the rest it prefers, in order:
    the pair that brings in the most people the course has not yet heard (so every course uses all eight),
    then people who have guided least in this course (so the guiding is spread across the cast).
    `used` is the list of pairs already guiding earlier lessons of the course.
    """
    start = (course_number * 3 + lesson_number) % len(PAIRS)
    order = [PAIRS[(start + step) % len(PAIRS)] for step in range(len(PAIRS))]
    free = [pair for pair in order if not set(pair) & set(taken)]
    if not free:
        raise ValueError('No free guiding pair')
    guided = [person for pair in used for person in pair]
    return max(free, key=lambda pair: (len(set(pair) - set(seen)), -sum(guided.count(p) for p in pair)))
