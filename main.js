function jumbler(indices, iterations = 0) {
  //given numbers as indicies
  //return # of times it took to reorder to 0
  //2,0,3,1 => 4
  // turn list of nums to array
  //grab first #, check index % 2 === 0
  // if not repeat until 0 is first.
  
  return indices[0] ? jumbler([...indices.splice(indices[0], 1), ...indices], ++iterations) : iterations;


}

// console.log(jumbler(2,0,3,1))// 4