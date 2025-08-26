interface user_name {
  foo_bar: string
}

function transform_name(params_exec: user_name) {
  console.log(params_exec.foo_bar)
}