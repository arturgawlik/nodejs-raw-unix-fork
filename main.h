#pragma once

#include "napi.h"

namespace nodejs_raw_unix_fork {
Napi::Value fork_create(const Napi::CallbackInfo &);
void simple_log(const Napi::CallbackInfo &);
} // namespace nodejs_raw_unix_fork
