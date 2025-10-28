#include "main.h"
#include <cstdio>

using namespace Napi;

namespace nodejs_raw_unix_fork {
Napi::Value fork_create(const CallbackInfo &info) {
  const auto env = info.Env();
  int p[2];
  int forkRes = fork();
  if (forkRes < 0) {
    const auto err = Error::New(env, "fork syscall returned error code.");
    err.ThrowAsJavaScriptException();
  }
  const auto res = Number::New(env, forkRes);
  return res;
}

void simple_log(const CallbackInfo &info) {
  const auto env = info.Env();
  const auto msg = info[0].As<String>();
  printf("%s\n", msg.Utf8Value().c_str());
}

} // namespace nodejs_raw_unix_fork

Napi::Object Init(Napi::Env env, Napi::Object exports) {
  exports.Set("fork_create",
              Napi::Function::New(env, nodejs_raw_unix_fork::fork_create));
  exports.Set("simple_log",
              Napi::Function::New(env, nodejs_raw_unix_fork::simple_log));
  return exports;
}

NODE_API_MODULE(addon, Init)