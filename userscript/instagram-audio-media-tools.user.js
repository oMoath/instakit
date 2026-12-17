// ==UserScript==
// @name         Instagram Audio & Media Tools
// @namespace    https://github.com/oMoath
// @version      1.0.0
// @description  Loop saved audio, download media, and preview profile photos on Instagram.
// @author       oMoath
// @copyright    2026, oMoath
// @license      MIT (project code); bundled libraries retain their own licenses
// @homepageURL  https://github.com/oMoath/instakit
// @downloadURL  https://raw.githubusercontent.com/oMoath/instakit/main/userscript/instagram-audio-media-tools.user.js
// @updateURL    https://raw.githubusercontent.com/oMoath/instakit/main/userscript/instagram-audio-media-tools.user.js
// @match        https://www.instagram.com/*
// @match        https://instagram.com/*
// @run-at       document-start
// @noframes
// @sandbox      DOM
// @inject-into  content
// @grant        GM_addElement
// @grant        GM_download
// @grant        GM_xmlhttpRequest
// @connect      cdninstagram.com
// @connect      fbcdn.net
// @connect      instagram.com
// ==/UserScript==
/*
Bundled licenses and notices:
MIT License

Copyright (c) 2026 oMoath (https://github.com/oMoath)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Third-party components retain their own licenses. See vendor/NOTICE.txt.

MIT License

Copyright (c) 2022 HOAI AN LE

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Copyright (c) 2012. Telecom ParisTech/TSI/MM/GPAC Cyril Concolato
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:
    * Redistributions of source code must retain the above copyright
      notice, this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above copyright
      notice, this list of conditions and the following disclaimer in the
      documentation and/or other materials provided with the distribution.
    * Neither the name of the copyright holder nor the
      names of its contributors may be used to endorse or promote products
      derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL <COPYRIGHT HOLDER> BE LIABLE FOR ANY
DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

GSAP 3.15.1, distributed by GreenSock / Webflow.

Source: https://www.npmjs.com/package/gsap/v/3.15.1

License: https://gsap.com/standard-license

The original copyright and license banner is retained in `gsap.min.js`.

The MP4 assembly module in `src/muxer/muxer-core.mjs` is adapted from
[hoaianle/Instagram-Downloader](https://github.com/hoaianle/Instagram-Downloader),
revision `fba3e0439aa43eb5a792a50dda03c3da017e633d`, under the MIT license.
The linked project also informed the on-demand media lookup and shortcode
conversion. Its license is included in `INSTAGRAM-DOWNLOADER-LICENSE.txt`.

Bundled MP4Box modules originate from that revision's `lib/mp4box/` directory.
Their license is retained in `mp4box/LICENSE`. These files assemble audio and
video locally; no remote media conversion service is used.
The same module is bundled into `userscript/instagram-audio-media-tools.user.js`
along with GSAP, MP4Box and the retained notices for userscript installation.

Project code and modifications are copyright (c) 2026 oMoath
(https://github.com/oMoath), under the root MIT license. Third-party copyright
and license terms above remain applicable to their respective components.

*/
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // vendor/gsap.min.js
  var require_gsap_min = __commonJS({
    "vendor/gsap.min.js"(exports, module) {
      /*!
       * GSAP 3.15.1
       * https://gsap.com
       * 
       * @license Copyright 2026, GreenSock. All rights reserved.
       * Subject to the terms at https://gsap.com/standard-license.
       * @author: Jack Doyle, jack@greensock.com
       */
      !(function(t, e) {
        "object" == typeof exports && "undefined" != typeof module ? e(exports) : "function" == typeof define && define.amd ? define(["exports"], e) : e((t = t || self).window = t.window || {});
      })(exports, function(e) {
        "use strict";
        function _inheritsLoose(t2, e2) {
          t2.prototype = Object.create(e2.prototype), (t2.prototype.constructor = t2).__proto__ = e2;
        }
        function _assertThisInitialized(t2) {
          if (void 0 === t2) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          return t2;
        }
        function r(t2) {
          return "string" == typeof t2;
        }
        function s(t2) {
          return "function" == typeof t2;
        }
        function t(t2) {
          return "number" == typeof t2;
        }
        function u(t2) {
          return void 0 === t2;
        }
        function v(t2) {
          return "object" == typeof t2;
        }
        function w(t2) {
          return false !== t2;
        }
        function x() {
          return "undefined" != typeof window;
        }
        function y(t2) {
          return s(t2) || r(t2);
        }
        function R(t2) {
          return (i = bt(t2, ht)) && Fe;
        }
        function S(t2, e2) {
          return console.warn("Invalid property", t2, "set to", e2, "Missing plugin? gsap.registerPlugin()");
        }
        function T(t2, e2) {
          return !e2 && console.warn(t2);
        }
        function U(t2, e2) {
          return t2 && (ht[t2] = e2) && i && (i[t2] = e2) || ht;
        }
        function V() {
          return 0;
        }
        function ga(t2) {
          var e2, r2, i2 = t2[0];
          if (v(i2) || s(i2) || (t2 = [t2]), !(e2 = (i2._gsap || {}).harness)) {
            for (r2 = yt.length; r2-- && !yt[r2].targetTest(i2); ) ;
            e2 = yt[r2];
          }
          for (r2 = t2.length; r2--; ) t2[r2] && (t2[r2]._gsap || (t2[r2]._gsap = new qt(t2[r2], e2))) || t2.splice(r2, 1);
          return t2;
        }
        function ha(t2) {
          return t2._gsap || ga(Pt(t2))[0]._gsap;
        }
        function ia(t2, e2, r2) {
          return (r2 = t2[e2]) && s(r2) ? t2[e2]() : u(r2) && t2.getAttribute && t2.getAttribute(e2) || r2;
        }
        function ja(t2, e2) {
          return (t2 = t2.split(",")).forEach(e2) || t2;
        }
        function ka(t2) {
          return Math.round(1e5 * t2) / 1e5 || 0;
        }
        function la(t2) {
          return Math.round(1e7 * t2) / 1e7 || 0;
        }
        function ma(t2, e2) {
          var r2 = e2.charAt(0), i2 = parseFloat(e2.substr(2));
          return t2 = parseFloat(t2), "+" === r2 ? t2 + i2 : "-" === r2 ? t2 - i2 : "*" === r2 ? t2 * i2 : t2 / i2;
        }
        function na(t2, e2) {
          for (var r2 = e2.length, i2 = 0; t2.indexOf(e2[i2]) < 0 && ++i2 < r2; ) ;
          return i2 < r2;
        }
        function oa() {
          var t2, e2, r2 = pt.length, i2 = pt.slice(0);
          for (_t = {}, t2 = pt.length = 0; t2 < r2; t2++) (e2 = i2[t2]) && e2._lazy && (e2.render(e2._lazy[0], e2._lazy[1], true)._lazy = 0);
        }
        function pa(t2) {
          return !!(t2._initted || t2._startAt || t2.add);
        }
        function qa(t2, e2, r2, i2) {
          pt.length && !L && oa(), t2.render(e2, r2, i2 || !!(L && e2 < 0 && pa(t2))), pt.length && !L && oa();
        }
        function ra(t2) {
          var e2 = parseFloat(t2);
          return (e2 || 0 === e2) && (t2 + "").match(ot).length < 2 ? e2 : r(t2) ? t2.trim() : t2;
        }
        function sa(t2) {
          return t2;
        }
        function ta(t2, e2) {
          for (var r2 in e2) r2 in t2 || (t2[r2] = e2[r2]);
          return t2;
        }
        function wa(t2, e2) {
          for (var r2 in e2) "__proto__" !== r2 && "constructor" !== r2 && "prototype" !== r2 && (t2[r2] = v(e2[r2]) ? wa(t2[r2] || (t2[r2] = {}), e2[r2]) : e2[r2]);
          return t2;
        }
        function xa(t2, e2) {
          var r2, i2 = {};
          for (r2 in t2) r2 in e2 || (i2[r2] = t2[r2]);
          return i2;
        }
        function ya(t2) {
          var e2 = t2.parent || I, r2 = t2.keyframes ? /* @__PURE__ */ (function _setKeyframeDefaults(i2) {
            return function(t3, e3) {
              for (var r3 in e3) r3 in t3 || "duration" === r3 && i2 || "ease" === r3 || (t3[r3] = e3[r3]);
            };
          })(K(t2.keyframes)) : ta;
          if (w(t2.inherit)) for (; e2; ) r2(t2, e2.vars.defaults), e2 = e2.parent || e2._dp;
          return t2;
        }
        function Aa(t2, e2, r2, i2, n2) {
          void 0 === r2 && (r2 = "_first"), void 0 === i2 && (i2 = "_last");
          var a2, s2 = t2[i2];
          if (n2) for (a2 = e2[n2]; s2 && s2[n2] > a2; ) s2 = s2._prev;
          return s2 ? (e2._next = s2._next, s2._next = e2) : (e2._next = t2[r2], t2[r2] = e2), e2._next ? e2._next._prev = e2 : t2[i2] = e2, e2._prev = s2, e2.parent = e2._dp = t2, e2;
        }
        function Ba(t2, e2, r2, i2) {
          void 0 === r2 && (r2 = "_first"), void 0 === i2 && (i2 = "_last");
          var n2 = e2._prev, a2 = e2._next;
          n2 ? n2._next = a2 : t2[r2] === e2 && (t2[r2] = a2), a2 ? a2._prev = n2 : t2[i2] === e2 && (t2[i2] = n2), e2._next = e2._prev = e2.parent = null;
        }
        function Ca(t2, e2) {
          t2.parent && (!e2 || t2.parent.autoRemoveChildren) && t2.parent.remove && t2.parent.remove(t2), t2._act = 0;
        }
        function Da(t2, e2) {
          if (t2 && (!e2 || e2._end > t2._dur || e2._start < 0)) for (var r2 = t2; r2; ) r2._dirty = 1, r2 = r2.parent;
          return t2;
        }
        function Fa(t2, e2, r2, i2) {
          return t2._startAt && (L ? t2._startAt.revert(ft) : t2.vars.immediateRender && !t2.vars.autoRevert || t2._startAt.render(e2, true, i2));
        }
        function Ha(t2) {
          return t2._repeat ? wt(t2._tTime, t2 = t2.duration() + t2._rDelay) * t2 : 0;
        }
        function Ja(t2, e2) {
          return (t2 - e2._start) * e2._ts + (0 <= e2._ts ? 0 : e2._dirty ? e2.totalDuration() : e2._tDur);
        }
        function Ka(t2) {
          return t2._end = la(t2._start + (t2._tDur / Math.abs(t2._ts || t2._rts || X) || 0));
        }
        function La(t2, e2) {
          var r2 = t2._dp;
          return r2 && r2.smoothChildTiming && t2._ts && (t2._start = la(r2._time - (0 < t2._ts ? e2 / t2._ts : ((t2._dirty ? t2.totalDuration() : t2._tDur) - e2) / -t2._ts)), Ka(t2), r2._dirty || Da(r2, t2)), t2;
        }
        function Ma(t2, e2) {
          var r2;
          if ((e2._time || !e2._dur && e2._initted || e2._start < t2._time && (e2._dur || !e2.add)) && (r2 = Ja(t2.rawTime(), e2), (!e2._dur || Mt(0, e2.totalDuration(), r2) - e2._tTime > X) && e2.render(r2, true)), Da(t2, e2)._dp && t2._initted && t2._time >= t2._dur && t2._ts) {
            if (t2._dur < t2.duration()) for (r2 = t2; r2._dp; ) 0 <= r2.rawTime() && r2.totalTime(r2._tTime), r2 = r2._dp;
            t2._zTime = -X;
          }
        }
        function Na(e2, r2, i2, n2) {
          return r2.parent && Ca(r2), r2._start = la((t(i2) ? i2 : !i2 && xt(r2) && (!e2._last || e2._last._start >= e2._time) ? e2._last ? e2._last._start : e2._time : i2 || e2 !== I ? Ot(e2, i2, r2) : e2._time) + r2._delay), r2._end = la(r2._start + (r2.totalDuration() / Math.abs(r2.timeScale()) || 0)), Aa(e2, r2, "_first", "_last", e2._sort ? "_start" : 0), xt(r2) || (e2._recent = r2), n2 || Ma(e2, r2), e2._ts < 0 && La(e2, e2._tTime), e2;
        }
        function Oa(t2, e2) {
          return (ht.ScrollTrigger || S("scrollTrigger", e2)) && ht.ScrollTrigger.create(e2, t2);
        }
        function Pa(t2, e2, r2, i2, n2) {
          return $t(t2, e2, n2), t2._initted ? !r2 && t2._pt && !L && (t2._dur && false !== t2.vars.lazy || !t2._dur && t2.vars.lazy) && f !== Lt.frame ? (pt.push(t2), t2._lazy = [n2, i2], 1) : void 0 : 1;
        }
        function Ua(t2, e2, r2, i2) {
          var n2 = t2._repeat, a2 = la(e2) || 0, s2 = t2._tTime / t2._tDur;
          return s2 && !i2 && (t2._time *= a2 / t2._dur), t2._dur = a2, t2._tDur = n2 ? n2 < 0 ? 1e10 : la(a2 * (n2 + 1) + t2._rDelay * n2) : a2, 0 < s2 && !i2 && La(t2, t2._tTime = t2._tDur * s2), t2.parent && Ka(t2), r2 || Da(t2.parent, t2), t2;
        }
        function Va(t2) {
          return t2 instanceof Gt ? Da(t2) : Ua(t2, t2._dur);
        }
        function Ya(e2, r2, i2) {
          var n2, a2, s2 = t(r2[1]), o2 = (s2 ? 2 : 1) + (e2 < 2 ? 0 : 1), u2 = r2[o2];
          if (s2 && (u2.duration = r2[1]), u2.parent = i2, e2) {
            for (n2 = u2, a2 = i2; a2 && !("immediateRender" in n2); ) n2 = a2.vars.defaults || {}, a2 = w(a2.vars.inherit) && a2.parent;
            u2.immediateRender = w(n2.immediateRender), e2 < 2 ? u2.runBackwards = 1 : u2.startAt = r2[o2 - 1];
          }
          return new te(r2[0], u2, r2[1 + o2]);
        }
        function Za(t2, e2) {
          return t2 || 0 === t2 ? e2(t2) : e2;
        }
        function _a(t2, e2) {
          return r(t2) && (e2 = ut.exec(t2)) ? e2[1] : "";
        }
        function cb(t2, e2) {
          return t2 && v(t2) && "length" in t2 && (!e2 && !t2.length || t2.length - 1 in t2 && v(t2[0])) && !t2.nodeType && t2 !== h;
        }
        function fb(r2) {
          return r2 = Pt(r2)[0] || T("Invalid scope") || {}, function(t2) {
            var e2 = r2.current || r2.nativeElement || r2;
            return Pt(t2, e2.querySelectorAll ? e2 : e2 === r2 ? T("Invalid scope") || a.createElement("div") : r2);
          };
        }
        function gb(t2) {
          return t2.sort(function() {
            return 0.5 - Math.random();
          });
        }
        function hb(t2) {
          if (s(t2)) return t2;
          var p2 = v(t2) ? t2 : { each: t2 }, _2 = jt(p2.ease), m2 = p2.from || 0, g2 = parseFloat(p2.base) || 0, y2 = {}, e2 = 0 < m2 && m2 < 1, T2 = isNaN(m2) || e2, b2 = p2.axis, w2 = m2, x2 = m2;
          return r(m2) ? w2 = x2 = { center: 0.5, edges: 0.5, end: 1 }[m2] || 0 : !e2 && T2 && (w2 = m2[0], x2 = m2[1]), function(t3, e3, r2) {
            var i2, n2, a2, s2, o2, u2, h2, l2, f2, c2 = (r2 || p2).length, d2 = y2[c2];
            if (!d2) {
              if (!(f2 = "auto" === p2.grid ? 0 : (p2.grid || [1, q])[1])) {
                for (h2 = -q; h2 < (h2 = r2[f2++].getBoundingClientRect().left) && f2 < c2; ) ;
                f2 < c2 && f2--;
              }
              for (d2 = y2[c2] = [], i2 = T2 ? Math.min(f2, c2) * w2 - 0.5 : m2 % f2, n2 = f2 === q ? 0 : T2 ? c2 * x2 / f2 - 0.5 : m2 / f2 | 0, l2 = q, u2 = h2 = 0; u2 < c2; u2++) a2 = u2 % f2 - i2, s2 = n2 - (u2 / f2 | 0), d2[u2] = o2 = b2 ? Math.abs("y" === b2 ? s2 : a2) : H(a2 * a2 + s2 * s2), h2 < o2 && (h2 = o2), o2 < l2 && (l2 = o2);
              "random" === m2 && gb(d2), d2.max = h2 - l2, d2.min = l2, d2.v = c2 = (parseFloat(p2.amount) || parseFloat(p2.each) * (c2 < f2 ? c2 - 1 : b2 ? "y" === b2 ? c2 / f2 : f2 : Math.max(f2, c2 / f2)) || 0) * ("edges" === m2 ? -1 : 1), d2.b = c2 < 0 ? g2 - c2 : g2, d2.u = _a(p2.amount || p2.each) || 0, _2 = _2 && c2 < 0 ? Yt(_2) : _2;
            }
            return c2 = (d2[t3] - d2.min) / d2.max || 0, la(d2.b + (_2 ? _2(c2) : c2) * d2.v) + d2.u;
          };
        }
        function ib(i2) {
          var n2 = Math.pow(10, ((i2 + "").split(".")[1] || "").length);
          return function(e2) {
            var r2 = la(Math.round(parseFloat(e2) / i2) * i2 * n2);
            return (r2 - r2 % 1) / n2 + (t(e2) ? 0 : _a(e2));
          };
        }
        function jb(h2, e2) {
          var l2, f2, r2 = K(h2);
          return !r2 && v(h2) && (l2 = r2 = h2.radius || q, h2.values ? (h2 = Pt(h2.values), (f2 = !t(h2[0])) && (l2 *= l2)) : h2 = ib(h2.increment)), Za(e2, r2 ? s(h2) ? function(t2) {
            return f2 = h2(t2), Math.abs(f2 - t2) <= l2 ? f2 : t2;
          } : function(e3) {
            for (var r3, i2, n2 = parseFloat(f2 ? e3.x : e3), a2 = parseFloat(f2 ? e3.y : 0), s2 = q, o2 = 0, u2 = h2.length; u2--; ) (r3 = f2 ? (r3 = h2[u2].x - n2) * r3 + (i2 = h2[u2].y - a2) * i2 : Math.abs(h2[u2] - n2)) < s2 && (s2 = r3, o2 = u2);
            return o2 = !l2 || s2 <= l2 ? h2[o2] : e3, f2 || o2 === e3 || t(e3) ? o2 : o2 + _a(e3);
          } : ib(h2));
        }
        function kb(t2, e2, r2, i2) {
          return Za(K(t2) ? !e2 : true === r2 ? !!(r2 = 0) : !i2, function() {
            return K(t2) ? t2[~~(Math.random() * t2.length)] : (r2 = r2 || 1e-5) && (i2 = r2 < 1 ? Math.pow(10, (r2 + "").length - 2) : 1) && Math.floor(Math.round((t2 - r2 / 2 + Math.random() * (e2 - t2 + 0.99 * r2)) / r2) * r2 * i2) / i2;
          });
        }
        function ob(e2, r2, t2) {
          return Za(t2, function(t3) {
            return e2[~~r2(t3)];
          });
        }
        function rb(t2) {
          return t2.replace(tt, function(t3) {
            var e2 = t3.indexOf("[") + 1, r2 = t3.substring(e2 || 7, e2 ? t3.indexOf("]") : t3.length - 1).split(et);
            return kb(e2 ? r2 : +r2[0], e2 ? 0 : +r2[1], +r2[2] || 1e-5);
          });
        }
        function ub(t2, e2, r2) {
          var i2, n2, a2, s2 = t2.labels, o2 = q;
          for (i2 in s2) (n2 = s2[i2] - e2) < 0 == !!r2 && n2 && o2 > (n2 = Math.abs(n2)) && (a2 = i2, o2 = n2);
          return a2;
        }
        function wb(t2) {
          return Ca(t2), t2.scrollTrigger && t2.scrollTrigger.kill(!!L), t2.progress() < 1 && At(t2, "onInterrupt"), t2;
        }
        function zb(t2) {
          if (t2) if (t2 = !t2.name && t2.default || t2, x() || t2.headless) {
            var e2 = t2.name, r2 = s(t2), i2 = e2 && !r2 && t2.init ? function() {
              this._props = [];
            } : t2, n2 = { init: V, render: _e, add: Ht, kill: Te, modifier: ve, rawVars: 0 }, a2 = { targetTest: 0, get: 0, getSetter: ue, aliases: {}, register: 0 };
            if (It(), t2 !== i2) {
              if (mt[e2]) return;
              ta(i2, ta(xa(t2, n2), a2)), bt(i2.prototype, bt(n2, xa(t2, a2))), mt[i2.prop = e2] = i2, t2.targetTest && (yt.push(i2), dt[e2] = 1), e2 = ("css" === e2 ? "CSS" : e2.charAt(0).toUpperCase() + e2.substr(1)) + "Plugin";
            }
            U(e2, i2), t2.register && t2.register(Fe, i2, we);
          } else Dt.push(t2);
        }
        function Cb(t2, e2, r2) {
          return (6 * (t2 += t2 < 0 ? 1 : 1 < t2 ? -1 : 0) < 1 ? e2 + (r2 - e2) * t2 * 6 : t2 < 0.5 ? r2 : 3 * t2 < 2 ? e2 + (r2 - e2) * (2 / 3 - t2) * 6 : e2) * zt + 0.5 | 0;
        }
        function Db(e2, r2, i2) {
          var n2, a2, s2, o2, u2, h2, l2, f2, c2, d2, p2 = e2 ? t(e2) ? [e2 >> 16, e2 >> 8 & zt, e2 & zt] : 0 : Rt.black;
          if (!p2) {
            if ("," === e2.substr(-1) && (e2 = e2.substr(0, e2.length - 1)), Rt[e2]) p2 = Rt[e2];
            else if ("#" === e2.charAt(0)) {
              if (e2.length < 6 && (e2 = "#" + (n2 = e2.charAt(1)) + n2 + (a2 = e2.charAt(2)) + a2 + (s2 = e2.charAt(3)) + s2 + (5 === e2.length ? e2.charAt(4) + e2.charAt(4) : "")), 9 === e2.length) return [(p2 = parseInt(e2.substr(1, 6), 16)) >> 16, p2 >> 8 & zt, p2 & zt, parseInt(e2.substr(7), 16) / 255];
              p2 = [(e2 = parseInt(e2.substr(1), 16)) >> 16, e2 >> 8 & zt, e2 & zt];
            } else if ("hsl" === e2.substr(0, 3)) if (p2 = d2 = e2.match(rt), r2) {
              if (~e2.indexOf("=")) return p2 = e2.match(it), i2 && p2.length < 4 && (p2[3] = 1), p2;
            } else o2 = +p2[0] % 360 / 360, u2 = p2[1] / 100, n2 = 2 * (h2 = p2[2] / 100) - (a2 = h2 <= 0.5 ? h2 * (u2 + 1) : h2 + u2 - h2 * u2), 3 < p2.length && (p2[3] *= 1), p2[0] = Cb(o2 + 1 / 3, n2, a2), p2[1] = Cb(o2, n2, a2), p2[2] = Cb(o2 - 1 / 3, n2, a2);
            else p2 = e2.match(rt) || Rt.transparent;
            p2 = p2.map(Number);
          }
          return r2 && !d2 && (n2 = p2[0] / zt, a2 = p2[1] / zt, s2 = p2[2] / zt, h2 = ((l2 = Math.max(n2, a2, s2)) + (f2 = Math.min(n2, a2, s2))) / 2, l2 === f2 ? o2 = u2 = 0 : (c2 = l2 - f2, u2 = 0.5 < h2 ? c2 / (2 - l2 - f2) : c2 / (l2 + f2), o2 = l2 === n2 ? (a2 - s2) / c2 + (a2 < s2 ? 6 : 0) : l2 === a2 ? (s2 - n2) / c2 + 2 : (n2 - a2) / c2 + 4, o2 *= 60), p2[0] = ~~(o2 + 0.5), p2[1] = ~~(100 * u2 + 0.5), p2[2] = ~~(100 * h2 + 0.5)), i2 && p2.length < 4 && (p2[3] = 1), p2;
        }
        function Eb(t2) {
          var r2 = [], i2 = [], n2 = -1;
          return t2.split(Et).forEach(function(t3) {
            var e2 = t3.match(nt) || [];
            r2.push.apply(r2, e2), i2.push(n2 += e2.length + 1);
          }), r2.c = i2, r2;
        }
        function Fb(t2, e2, r2) {
          var i2, n2, a2, s2, o2 = "", u2 = (t2 + o2).match(Et), h2 = e2 ? "hsla(" : "rgba(", l2 = 0;
          if (!u2) return t2;
          if (u2 = u2.map(function(t3) {
            return (t3 = Db(t3, e2, 1)) && h2 + (e2 ? t3[0] + "," + t3[1] + "%," + t3[2] + "%," + t3[3] : t3.join(",")) + ")";
          }), r2 && (a2 = Eb(t2), (i2 = r2.c).join(o2) !== a2.c.join(o2))) for (s2 = (n2 = t2.replace(Et, "1").split(nt)).length - 1; l2 < s2; l2++) o2 += n2[l2] + (~i2.indexOf(l2) ? u2.shift() || h2 + "0,0,0,0)" : (a2.length ? a2 : u2.length ? u2 : r2).shift());
          if (!n2) for (s2 = (n2 = t2.split(Et)).length - 1; l2 < s2; l2++) o2 += n2[l2] + u2[l2];
          return o2 + n2[s2];
        }
        function Ib(t2) {
          var e2, r2 = t2.join(" ");
          if (Et.lastIndex = 0, Et.test(r2)) return e2 = Ft.test(r2), t2[1] = Fb(t2[1], e2), t2[0] = Fb(t2[0], e2, Eb(t2[1])), true;
        }
        function Rb(t2) {
          var e2 = (t2 + "").split("("), r2 = Bt[e2[0]];
          return r2 && 1 < e2.length && r2.config ? r2.config.apply(null, ~t2.indexOf("{") ? [(function _parseObjectInString(t3) {
            for (var e3, r3, i2, n2 = {}, a2 = t3.substr(1, t3.length - 3).split(":"), s2 = a2[0], o2 = 1, u2 = a2.length; o2 < u2; o2++) r3 = a2[o2], e3 = o2 !== u2 - 1 ? r3.lastIndexOf(",") : r3.length, i2 = r3.substr(0, e3), n2[s2] = isNaN(i2) ? i2.replace(Ut, "").trim() : +i2, s2 = r3.substr(e3 + 1).trim();
            return n2;
          })(e2[1])] : (function _valueInParentheses(t3) {
            var e3 = t3.indexOf("(") + 1, r3 = t3.indexOf(")"), i2 = t3.indexOf("(", e3);
            return t3.substring(e3, ~i2 && i2 < r3 ? t3.indexOf(")", r3 + 1) : r3);
          })(t2).split(",").map(ra)) : Bt._CE && Nt.test(t2) ? Bt._CE("", t2) : r2;
        }
        function Ub(t2, e2, r2, i2) {
          void 0 === r2 && (r2 = function easeOut(t3) {
            return 1 - e2(1 - t3);
          }), void 0 === i2 && (i2 = function easeInOut(t3) {
            return t3 < 0.5 ? e2(2 * t3) / 2 : 1 - e2(2 * (1 - t3)) / 2;
          });
          var n2, a2 = { easeIn: e2, easeOut: r2, easeInOut: i2 };
          return ja(t2, function(t3) {
            for (var e3 in Bt[t3] = ht[t3] = a2, Bt[n2 = t3.toLowerCase()] = r2, a2) Bt[n2 + ("easeIn" === e3 ? ".in" : "easeOut" === e3 ? ".out" : ".inOut")] = Bt[t3 + "." + e3] = a2[e3];
          }), a2;
        }
        function Vb(e2) {
          return function(t2) {
            return t2 < 0.5 ? (1 - e2(1 - 2 * t2)) / 2 : 0.5 + e2(2 * (t2 - 0.5)) / 2;
          };
        }
        function Wb(r2, t2, e2) {
          function Gm(t3) {
            return 1 === t3 ? 1 : i2 * Math.pow(2, -10 * t3) * Q((t3 - a2) * n2) + 1;
          }
          var i2 = 1 <= t2 ? t2 : 1, n2 = (e2 || (r2 ? 0.3 : 0.45)) / (t2 < 1 ? t2 : 1), a2 = n2 / G * (Math.asin(1 / i2) || 0), s2 = "out" === r2 ? Gm : "in" === r2 ? function(t3) {
            return 1 - Gm(1 - t3);
          } : Vb(Gm);
          return n2 = G / n2, s2.config = function(t3, e3) {
            return Wb(r2, t3, e3);
          }, s2;
        }
        function Xb(e2, r2) {
          function Om(t3) {
            return t3 ? --t3 * t3 * ((r2 + 1) * t3 + r2) + 1 : 0;
          }
          void 0 === r2 && (r2 = 1.70158);
          var t2 = "out" === e2 ? Om : "in" === e2 ? function(t3) {
            return 1 - Om(1 - t3);
          } : Vb(Om);
          return t2.config = function(t3) {
            return Xb(e2, t3);
          }, t2;
        }
        var F, L, l, I, h, n, a, i, o, f, c, d, p, _, m, g, b, k, O, M, C, P, A, D, z, E, B, N, Y = { autoSleep: 120, force3D: "auto", nullTargetWarn: 1, units: { lineHeight: "" } }, j = { duration: 0.5, overwrite: false, delay: 0 }, q = 1e8, X = 1 / q, G = 2 * Math.PI, Z = G / 4, W = 0, H = Math.sqrt, $ = Math.cos, Q = Math.sin, J = "function" == typeof ArrayBuffer && ArrayBuffer.isView || function() {
        }, K = Array.isArray, tt = /random\([^)]+\)/g, et = /,\s*/g, rt = /(?:-?\.?\d|\.)+/gi, it = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, nt = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, at = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, st = /[+-]=-?[.\d]+/, ot = /[^,'"\[\]\s]+/gi, ut = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, ht = {}, lt = { suppressEvents: true, isStart: true, kill: false }, ft = { suppressEvents: true, kill: false }, ct = { suppressEvents: true }, dt = {}, pt = [], _t = {}, mt = {}, gt = {}, vt = 30, yt = [], Tt = "", bt = function _merge(t2, e2) {
          for (var r2 in e2) t2[r2] = e2[r2];
          return t2;
        }, wt = function _animationCycle(t2, e2) {
          var r2 = Math.floor(t2 = la(t2 / e2));
          return t2 && r2 === t2 ? r2 - 1 : r2;
        }, xt = function _isFromOrFromStart(t2) {
          var e2 = t2.data;
          return "isFromStart" === e2 || "isStart" === e2;
        }, kt = { _start: 0, endTime: V, totalDuration: V }, Ot = function _parsePosition(t2, e2, i2) {
          var n2, a2, s2, o2 = t2.labels, u2 = t2._recent || kt, h2 = t2.duration() >= q ? u2.endTime(false) : t2._dur;
          return r(e2) && (isNaN(e2) || e2 in o2) ? (a2 = e2.charAt(0), s2 = "%" === e2.substr(-1), n2 = e2.indexOf("="), "<" === a2 || ">" === a2 ? (0 <= n2 && (e2 = e2.replace(/=/, "")), ("<" === a2 ? u2._start : u2.endTime(0 <= u2._repeat)) + (parseFloat(e2.substr(1)) || 0) * (s2 ? (n2 < 0 ? u2 : i2).totalDuration() / 100 : 1)) : n2 < 0 ? (e2 in o2 || (o2[e2] = h2), o2[e2]) : (a2 = parseFloat(e2.charAt(n2 - 1) + e2.substr(n2 + 1)), s2 && i2 && (a2 = a2 / 100 * (K(i2) ? i2[0] : i2).totalDuration()), 1 < n2 ? _parsePosition(t2, e2.substr(0, n2 - 1), i2) + a2 : h2 + a2)) : null == e2 ? h2 : +e2;
        }, Mt = function _clamp(t2, e2, r2) {
          return r2 < t2 ? t2 : e2 < r2 ? e2 : r2;
        }, Ct = [].slice, Pt = function toArray(t2, e2, i2) {
          return l && !e2 && l.selector ? l.selector(t2) : !r(t2) || i2 || !n && It() ? K(t2) ? (function _flatten(t3, e3, i3) {
            return void 0 === i3 && (i3 = []), t3.forEach(function(t4) {
              return r(t4) && !e3 || cb(t4, 1) ? i3.push.apply(i3, Pt(t4)) : i3.push(t4);
            }) || i3;
          })(t2, i2) : cb(t2) ? Ct.call(t2, 0) : t2 ? [t2] : [] : Ct.call((e2 || a).querySelectorAll(t2), 0);
        }, St = function mapRange(e2, t2, r2, i2, n2) {
          var a2 = t2 - e2, s2 = i2 - r2;
          return Za(n2, function(t3) {
            return r2 + ((t3 - e2) / a2 * s2 || 0);
          });
        }, At = function _callback(t2, e2, r2) {
          var i2, n2, a2, s2 = t2.vars, o2 = s2[e2], u2 = l, h2 = t2._ctx;
          if (o2) return i2 = s2[e2 + "Params"], n2 = s2.callbackScope || t2, r2 && pt.length && oa(), h2 && (l = h2), a2 = i2 ? o2.apply(n2, i2) : o2.call(n2), l = u2, a2;
        }, Dt = [], zt = 255, Rt = { aqua: [0, zt, zt], lime: [0, zt, 0], silver: [192, 192, 192], black: [0, 0, 0], maroon: [128, 0, 0], teal: [0, 128, 128], blue: [0, 0, zt], navy: [0, 0, 128], white: [zt, zt, zt], olive: [128, 128, 0], yellow: [zt, zt, 0], orange: [zt, 165, 0], gray: [128, 128, 128], purple: [128, 0, 128], green: [0, 128, 0], red: [zt, 0, 0], pink: [zt, 192, 203], cyan: [0, zt, zt], transparent: [zt, zt, zt, 0] }, Et = (function() {
          var t2, e2 = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";
          for (t2 in Rt) e2 += "|" + t2 + "\\b";
          return new RegExp(e2 + ")", "gi");
        })(), Ft = /hsl[a]?\(/, Lt = (O = Date.now, M = 500, C = 33, P = O(), A = P, z = D = 1e3 / 240, g = { time: 0, frame: 0, tick: function tick() {
          zl(true);
        }, deltaRatio: function deltaRatio(t2) {
          return b / (1e3 / (t2 || 60));
        }, wake: function wake() {
          o && (!n && x() && (h = n = window, a = h.document || {}, ht.gsap = Fe, (h.gsapVersions || (h.gsapVersions = [])).push(Fe.version), R(i || h.GreenSockGlobals || !h.gsap && h || {}), Dt.forEach(zb)), m = "undefined" != typeof requestAnimationFrame && requestAnimationFrame, p && g.sleep(), _ = m || function(t2) {
            return setTimeout(t2, z - 1e3 * g.time + 1 | 0);
          }, d = 1, zl(2));
        }, sleep: function sleep() {
          (m ? cancelAnimationFrame : clearTimeout)(p), d = 0, _ = V;
        }, lagSmoothing: function lagSmoothing(t2, e2) {
          M = t2 || 1 / 0, C = Math.min(e2 || 33, M);
        }, fps: function fps(t2) {
          D = 1e3 / (t2 || 240), z = 1e3 * g.time + D;
        }, add: function add(n2, t2, e2) {
          var a2 = t2 ? function(t3, e3, r2, i2) {
            n2(t3, e3, r2, i2), g.remove(a2);
          } : n2;
          return g.remove(n2), E[e2 ? "unshift" : "push"](a2), It(), a2;
        }, remove: function remove(t2, e2) {
          ~(e2 = E.indexOf(t2)) && E.splice(e2, 1) && e2 <= k && k--;
        }, _listeners: E = [] }), It = function _wake() {
          return !d && Lt.wake();
        }, Bt = {}, Nt = /^[\d.\-M][\d.\-,\s]/, Ut = /["']/g, Yt = function _invertEase(e2) {
          return function(t2) {
            return 1 - e2(1 - t2);
          };
        }, jt = function _parseEase(t2, e2) {
          return t2 && (s(t2) ? t2 : Bt[t2] || Rb(t2)) || e2;
        };
        function zl(t2) {
          var e2, r2, i2, n2, a2 = O() - A, s2 = true === t2;
          if ((M < a2 || a2 < 0) && (P += a2 - C), (0 < (e2 = (i2 = (A += a2) - P) - z) || s2) && (n2 = ++g.frame, b = i2 - 1e3 * g.time, g.time = i2 /= 1e3, z += e2 + (D <= e2 ? 0 : D - e2), r2 = 1), s2 || (p = _(zl)), r2) for (k = 0; k < E.length; k++) E[k](i2, b, n2, t2);
        }
        function dn(t2) {
          return t2 < N ? B * t2 * t2 : t2 < 0.7272727272727273 ? B * Math.pow(t2 - 1.5 / 2.75, 2) + 0.75 : t2 < 0.9090909090909092 ? B * (t2 -= 2.25 / 2.75) * t2 + 0.9375 : B * Math.pow(t2 - 2.625 / 2.75, 2) + 0.984375;
        }
        ja("Linear,Quad,Cubic,Quart,Quint,Strong", function(t2, e2) {
          var r2 = e2 < 5 ? e2 + 1 : e2;
          Ub(t2 + ",Power" + (r2 - 1), e2 ? function(t3) {
            return Math.pow(t3, r2);
          } : function(t3) {
            return t3;
          }, function(t3) {
            return 1 - Math.pow(1 - t3, r2);
          }, function(t3) {
            return t3 < 0.5 ? Math.pow(2 * t3, r2) / 2 : 1 - Math.pow(2 * (1 - t3), r2) / 2;
          });
        }), Bt.Linear.easeNone = Bt.none = Bt.Linear.easeIn, Ub("Elastic", Wb("in"), Wb("out"), Wb()), B = 7.5625, N = 1 / 2.75, Ub("Bounce", function(t2) {
          return 1 - dn(1 - t2);
        }, dn), Ub("Expo", function(t2) {
          return Math.pow(2, 10 * (t2 - 1)) * t2 + t2 * t2 * t2 * t2 * t2 * t2 * (1 - t2);
        }), Ub("Circ", function(t2) {
          return -(H(1 - t2 * t2) - 1);
        }), Ub("Sine", function(t2) {
          return 1 === t2 ? 1 : 1 - $(t2 * Z);
        }), Ub("Back", Xb("in"), Xb("out"), Xb()), Bt.SteppedEase = Bt.steps = ht.SteppedEase = { config: function config(t2, e2) {
          void 0 === t2 && (t2 = 1);
          var r2 = 1 / t2, i2 = t2 + (e2 ? 0 : 1), n2 = e2 ? 1 : 0;
          return function(t3) {
            return ((i2 * Mt(0, 0.99999999, t3) | 0) + n2) * r2;
          };
        } }, j.ease = Bt["quad.out"], ja("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(t2) {
          return Tt += t2 + "," + t2 + "Params,";
        });
        var Vt, qt = function GSCache(t2, e2) {
          this.id = W++, (t2._gsap = this).target = t2, this.harness = e2, this.get = e2 ? e2.get : ia, this.set = e2 ? e2.getSetter : ue;
        }, Xt = ((Vt = Animation.prototype).delay = function delay(t2) {
          return t2 || 0 === t2 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + t2 - this._delay), this._delay = t2, this) : this._delay;
        }, Vt.duration = function duration(t2) {
          return arguments.length ? this.totalDuration(0 < this._repeat ? t2 + (t2 + this._rDelay) * this._repeat : t2) : this.totalDuration() && this._dur;
        }, Vt.totalDuration = function totalDuration(t2) {
          return arguments.length ? (this._dirty = 0, Ua(this, this._repeat < 0 ? t2 : (t2 - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
        }, Vt.totalTime = function totalTime(t2, e2) {
          if (It(), !arguments.length) return this._tTime;
          var r2 = this._dp;
          if (r2 && r2.smoothChildTiming && this._ts) {
            for (La(this, t2), !r2._dp || r2.parent || Ma(r2, this); r2 && r2.parent; ) r2.parent._time !== r2._start + (0 <= r2._ts ? r2._tTime / r2._ts : (r2.totalDuration() - r2._tTime) / -r2._ts) && r2.totalTime(r2._tTime, true), r2 = r2.parent;
            !this.parent && this._dp.autoRemoveChildren && (0 < this._ts && t2 < this._tDur || this._ts < 0 && 0 < t2 || !this._tDur && !t2) && Na(this._dp, this, this._start - this._delay);
          }
          return (this._tTime !== t2 || !this._dur && !e2 || this._initted && Math.abs(this._zTime) === X || !this._initted && this._dur && t2 || !t2 && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = t2), qa(this, t2, e2)), this;
        }, Vt.time = function time(t2, e2) {
          return arguments.length ? this.totalTime(Math.min(this.totalDuration(), t2 + Ha(this)) % (this._dur + this._rDelay) || (t2 ? this._dur : 0), e2) : this._time;
        }, Vt.totalProgress = function totalProgress(t2, e2) {
          return arguments.length ? this.totalTime(this.totalDuration() * t2, e2) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : 0 <= this.rawTime() && this._initted ? 1 : 0;
        }, Vt.progress = function progress(t2, e2) {
          return arguments.length ? this.totalTime(this.duration() * (!this._yoyo || 1 & this.iteration() ? t2 : 1 - t2) + Ha(this), e2) : this.duration() ? Math.min(1, this._time / this._dur) : 0 < this.rawTime() ? 1 : 0;
        }, Vt.iteration = function iteration(t2, e2) {
          var r2 = this.duration() + this._rDelay;
          return arguments.length ? this.totalTime(this._time + (t2 - 1) * r2, e2) : this._repeat ? wt(this._tTime, r2) + 1 : 1;
        }, Vt.timeScale = function timeScale(t2, e2) {
          if (!arguments.length) return this._rts === -X ? 0 : this._rts;
          if (this._rts === t2) return this;
          var r2 = this.parent && this._ts ? Ja(this.parent._time, this) : this._tTime, i2 = this._rts < 0;
          this._rts = +t2 || 0, this._ts = this._ps || t2 === -X ? 0 : this._rts;
          var n2 = this.totalDuration();
          return (i2 != this._rts < 0 || 0 < r2 && r2 < n2) && this.totalTime(Mt(-Math.abs(this._delay), n2, r2), false !== e2), Ka(this), (function _recacheAncestors(t3) {
            for (var e3 = t3.parent; e3 && e3.parent; ) e3._dirty = 1, e3.totalDuration(), e3 = e3.parent;
            return t3;
          })(this);
        }, Vt.paused = function paused(t2) {
          if (!arguments.length) return this._ps;
          if (this._ps !== t2) if (this._ps = t2) this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
          else {
            It(), this._ts = this._rts;
            var e2, r2 = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, i2 = 1 === this.progress() && Math.abs(this._zTime) !== X;
            if (i2) for (this._tTime -= X, e2 = this._first; e2; ) {
              if (!e2._dur && e2._zTime < 0 && e2._ts && e2._start <= r2 + X) {
                i2 = false;
                break;
              }
              e2 = e2._next;
            }
            this.totalTime(r2, i2);
          }
          return this;
        }, Vt.startTime = function startTime(t2) {
          if (arguments.length) {
            this._start = la(t2);
            var e2 = this.parent || this._dp;
            return !e2 || !e2._sort && this.parent || Na(e2, this, this._start - this._delay), this;
          }
          return this._start;
        }, Vt.endTime = function endTime(t2) {
          return this._start + (w(t2) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
        }, Vt.rawTime = function rawTime(t2) {
          var e2 = this.parent || this._dp;
          return e2 ? t2 && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Ja(e2.rawTime(t2), this) : this._tTime : this._tTime;
        }, Vt.revert = function revert(t2) {
          void 0 === t2 && (t2 = ct);
          var e2 = L;
          return L = t2, pa(this) && (this.timeline && this.timeline.revert(t2), this.totalTime(-0.01, t2.suppressEvents)), "nested" !== this.data && false !== t2.kill && this.kill(), L = e2, this;
        }, Vt.globalTime = function globalTime(t2) {
          for (var e2 = this, r2 = arguments.length ? t2 : e2.rawTime(); e2; ) r2 = e2._start + r2 / (Math.abs(e2._ts) || 1), e2 = e2._dp;
          return !this.parent && this._sat ? this._sat.globalTime(t2) : r2;
        }, Vt.repeat = function repeat(t2) {
          return arguments.length ? (this._repeat = t2 === 1 / 0 ? -2 : t2, Va(this)) : -2 === this._repeat ? 1 / 0 : this._repeat;
        }, Vt.repeatDelay = function repeatDelay(t2) {
          if (arguments.length) {
            var e2 = this._time;
            return this._rDelay = t2, Va(this), e2 ? this.time(e2) : this;
          }
          return this._rDelay;
        }, Vt.yoyo = function yoyo(t2) {
          return arguments.length ? (this._yoyo = t2, this) : this._yoyo;
        }, Vt.seek = function seek(t2, e2) {
          return this.totalTime(Ot(this, t2), w(e2));
        }, Vt.restart = function restart(t2, e2) {
          return this.play().totalTime(t2 ? -this._delay : 0, w(e2)), this._dur || (this._zTime = -X), this;
        }, Vt.play = function play(t2, e2) {
          return null != t2 && this.seek(t2, e2), this.reversed(false).paused(false);
        }, Vt.reverse = function reverse(t2, e2) {
          return null != t2 && this.seek(t2 || this.totalDuration(), e2), this.reversed(true).paused(false);
        }, Vt.pause = function pause(t2, e2) {
          return null != t2 && this.seek(t2, e2), this.paused(true);
        }, Vt.resume = function resume() {
          return this.paused(false);
        }, Vt.reversed = function reversed(t2) {
          return arguments.length ? (!!t2 !== this.reversed() && this.timeScale(-this._rts || (t2 ? -X : 0)), this) : this._rts < 0;
        }, Vt.invalidate = function invalidate() {
          return this._initted = this._act = 0, this._zTime = -X, this;
        }, Vt.isActive = function isActive() {
          var t2, e2 = this.parent || this._dp, r2 = this._start;
          return !(e2 && !(this._ts && this._initted && e2.isActive() && (t2 = e2.rawTime(true)) >= r2 && t2 < this.endTime(true) - X));
        }, Vt.eventCallback = function eventCallback(t2, e2, r2) {
          var i2 = this.vars;
          return 1 < arguments.length ? (e2 ? (i2[t2] = e2, r2 && (i2[t2 + "Params"] = r2), "onUpdate" === t2 && (this._onUpdate = e2)) : delete i2[t2], this) : i2[t2];
        }, Vt.then = function then(t2) {
          var i2 = this, n2 = i2._prom;
          return new Promise(function(e2) {
            function Fo() {
              var t3 = i2.then;
              i2.then = null, n2 && n2(), s(r2) && (r2 = r2(i2)) && (r2.then || r2 === i2) && (i2.then = t3), e2(r2), i2.then = t3;
            }
            var r2 = s(t2) ? t2 : sa;
            i2._initted && 1 === i2.totalProgress() && 0 <= i2._ts || !i2._tTime && i2._ts < 0 ? Fo() : i2._prom = Fo;
          });
        }, Vt.kill = function kill() {
          wb(this);
        }, Animation);
        function Animation(t2) {
          this.vars = t2, this._delay = +t2.delay || 0, (this._repeat = t2.repeat === 1 / 0 ? -2 : t2.repeat || 0) && (this._rDelay = t2.repeatDelay || 0, this._yoyo = !!t2.yoyo || !!t2.yoyoEase), this._ts = 1, Ua(this, +t2.duration, 1, 1), this.data = t2.data, l && (this._ctx = l).data.push(this), d || Lt.wake();
        }
        ta(Xt.prototype, { _time: 0, _start: 0, _end: 0, _tTime: 0, _tDur: 0, _dirty: 0, _repeat: 0, _yoyo: false, parent: null, _initted: false, _rDelay: 0, _ts: 1, _dp: 0, ratio: 0, _zTime: -X, _prom: 0, _ps: false, _rts: 1 });
        var Gt = (function(i2) {
          function Timeline(t2, e3) {
            var r2;
            return void 0 === t2 && (t2 = {}), (r2 = i2.call(this, t2) || this).labels = {}, r2.smoothChildTiming = !!t2.smoothChildTiming, r2.autoRemoveChildren = !!t2.autoRemoveChildren, r2._sort = w(t2.sortChildren), I && Na(t2.parent || I, _assertThisInitialized(r2), e3), t2.reversed && r2.reverse(), t2.paused && r2.paused(true), t2.scrollTrigger && Oa(_assertThisInitialized(r2), t2.scrollTrigger), r2;
          }
          _inheritsLoose(Timeline, i2);
          var e2 = Timeline.prototype;
          return e2.to = function to(t2, e3, r2) {
            return Ya(0, arguments, this), this;
          }, e2.from = function from(t2, e3, r2) {
            return Ya(1, arguments, this), this;
          }, e2.fromTo = function fromTo(t2, e3, r2, i3) {
            return Ya(2, arguments, this), this;
          }, e2.set = function set(t2, e3, r2) {
            return e3.duration = 0, e3.parent = this, ya(e3).repeatDelay || (e3.repeat = 0), e3.immediateRender = !!e3.immediateRender, new te(t2, e3, Ot(this, r2), 1), this;
          }, e2.call = function call(t2, e3, r2) {
            return Na(this, te.delayedCall(0, t2, e3), r2);
          }, e2.staggerTo = function staggerTo(t2, e3, r2, i3, n2, a2, s2) {
            return r2.duration = e3, r2.stagger = r2.stagger || i3, r2.onComplete = a2, r2.onCompleteParams = s2, r2.parent = this, new te(t2, r2, Ot(this, n2)), this;
          }, e2.staggerFrom = function staggerFrom(t2, e3, r2, i3, n2, a2, s2) {
            return r2.runBackwards = 1, ya(r2).immediateRender = w(r2.immediateRender), this.staggerTo(t2, e3, r2, i3, n2, a2, s2);
          }, e2.staggerFromTo = function staggerFromTo(t2, e3, r2, i3, n2, a2, s2, o2) {
            return i3.startAt = r2, ya(i3).immediateRender = w(i3.immediateRender), this.staggerTo(t2, e3, i3, n2, a2, s2, o2);
          }, e2.render = function render(t2, e3, r2) {
            var i3, n2, a2, s2, o2, u2, h2, l2, f2, c2, d2, p2, _2 = this._time, m2 = this._dirty ? this.totalDuration() : this._tDur, g2 = this._dur, v2 = t2 <= 0 ? 0 : la(t2), y2 = this._zTime < 0 != t2 < 0 && (this._initted || !g2);
            if (this !== I && m2 < v2 && 0 <= t2 && (v2 = m2), v2 !== this._tTime || r2 || y2) {
              if (_2 !== this._time && g2 && (v2 += this._time - _2, t2 += this._time - _2), i3 = v2, f2 = this._start, u2 = !(l2 = this._ts), y2 && (g2 || (_2 = this._zTime), !t2 && e3 || (this._zTime = t2)), this._repeat) {
                if (d2 = this._yoyo, o2 = g2 + this._rDelay, this._repeat < -1 && t2 < 0) return this.totalTime(100 * o2 + t2, e3, r2);
                if (i3 = la(v2 % o2), v2 === m2 ? (s2 = this._repeat, i3 = g2) : ((s2 = ~~(c2 = la(v2 / o2))) && s2 === c2 && (i3 = g2, s2--), g2 < i3 && (i3 = g2)), c2 = wt(this._tTime, o2), !_2 && this._tTime && c2 !== s2 && this._tTime - c2 * o2 - this._dur <= 0 && (c2 = s2), d2 && 1 & s2 && (i3 = g2 - i3, p2 = 1), s2 !== c2 && !this._lock) {
                  var T2 = d2 && 1 & c2, b2 = T2 === (d2 && 1 & s2);
                  if (s2 < c2 && (T2 = !T2), _2 = T2 ? 0 : v2 % g2 ? g2 : v2, this._lock = 1, this.render(_2 || (p2 ? 0 : la(s2 * o2)), e3, !g2)._lock = 0, this._tTime = v2, !e3 && this.parent && At(this, "onRepeat"), this.vars.repeatRefresh && !p2 && (this.invalidate()._lock = 1, c2 = s2), _2 && _2 !== this._time || u2 != !this._ts || this.vars.onRepeat && !this.parent && !this._act) return this;
                  if (g2 = this._dur, m2 = this._tDur, b2 && (this._lock = 2, _2 = T2 ? g2 : -1e-4, this.render(_2, true), this.vars.repeatRefresh && !p2 && this.invalidate()), this._lock = 0, !this._ts && !u2) return this;
                }
              }
              if (this._hasPause && !this._forcing && this._lock < 2 && (h2 = (function _findNextPauseTween(t3, e4, r3) {
                var i4;
                if (e4 < r3) for (i4 = t3._first; i4 && i4._start <= r3; ) {
                  if ("isPause" === i4.data && i4._start > e4) return i4;
                  i4 = i4._next;
                }
                else for (i4 = t3._last; i4 && i4._start >= r3; ) {
                  if ("isPause" === i4.data && i4._start < e4) return i4;
                  i4 = i4._prev;
                }
              })(this, la(_2), la(i3))) && (v2 -= i3 - (i3 = h2._start)), this._tTime = v2, this._time = i3, this._act = !!l2, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = t2, _2 = 0), !_2 && v2 && g2 && !e3 && !c2 && (At(this, "onStart"), this._tTime !== v2)) return this;
              if (_2 <= i3 && 0 <= t2) for (n2 = this._first; n2; ) {
                if (a2 = n2._next, (n2._act || i3 >= n2._start) && n2._ts && h2 !== n2) {
                  if (n2.parent !== this) return this.render(t2, e3, r2);
                  if (n2.render(0 < n2._ts ? (i3 - n2._start) * n2._ts : (n2._dirty ? n2.totalDuration() : n2._tDur) + (i3 - n2._start) * n2._ts, e3, r2), i3 !== this._time || !this._ts && !u2) {
                    h2 = 0, a2 && (v2 += this._zTime = -X);
                    break;
                  }
                }
                n2 = a2;
              }
              else {
                n2 = this._last;
                for (var w2 = t2 < 0 ? t2 : i3; n2; ) {
                  if (a2 = n2._prev, (n2._act || w2 <= n2._end) && n2._ts && h2 !== n2) {
                    if (n2.parent !== this) return this.render(t2, e3, r2);
                    if (n2.render(0 < n2._ts ? (w2 - n2._start) * n2._ts : (n2._dirty ? n2.totalDuration() : n2._tDur) + (w2 - n2._start) * n2._ts, e3, r2 || L && pa(n2)), i3 !== this._time || !this._ts && !u2) {
                      h2 = 0, a2 && (v2 += this._zTime = w2 ? -X : X);
                      break;
                    }
                  }
                  n2 = a2;
                }
              }
              if (h2 && !e3 && (this.pause(), h2.render(_2 <= i3 ? 0 : -X)._zTime = _2 <= i3 ? 1 : -1, this._ts)) return this._start = f2, Ka(this), this.render(t2, e3, r2);
              this._onUpdate && !e3 && At(this, "onUpdate", true), (v2 === m2 && this._tTime >= this.totalDuration() || !v2 && _2) && (f2 !== this._start && Math.abs(l2) === Math.abs(this._ts) || this._lock || (!t2 && g2 || !(v2 === m2 && 0 < this._ts || !v2 && this._ts < 0) || Ca(this, 1), e3 || t2 < 0 && !_2 || !v2 && !_2 && m2 || (At(this, v2 === m2 && 0 <= t2 ? "onComplete" : "onReverseComplete", true), !this._prom || v2 < m2 && 0 < this.timeScale() || this._prom())));
            }
            return this;
          }, e2.add = function add(e3, i3) {
            var n2 = this;
            if (t(i3) || (i3 = Ot(this, i3, e3)), !(e3 instanceof Xt)) {
              if (K(e3)) return e3.forEach(function(t2) {
                return n2.add(t2, i3);
              }), this;
              if (r(e3)) return this.addLabel(e3, i3);
              if (!s(e3)) return this;
              e3 = te.delayedCall(0, e3);
            }
            return this !== e3 ? Na(this, e3, i3) : this;
          }, e2.getChildren = function getChildren(t2, e3, r2, i3) {
            void 0 === t2 && (t2 = true), void 0 === e3 && (e3 = true), void 0 === r2 && (r2 = true), void 0 === i3 && (i3 = -q);
            for (var n2 = [], a2 = this._first; a2; ) a2._start >= i3 && (a2 instanceof te ? e3 && n2.push(a2) : (r2 && n2.push(a2), t2 && n2.push.apply(n2, a2.getChildren(true, e3, r2)))), a2 = a2._next;
            return n2;
          }, e2.getById = function getById(t2) {
            for (var e3 = this.getChildren(1, 1, 1), r2 = e3.length; r2--; ) if (e3[r2].vars.id === t2) return e3[r2];
          }, e2.remove = function remove(t2) {
            return r(t2) ? this.removeLabel(t2) : s(t2) ? this.killTweensOf(t2) : (t2.parent === this && Ba(this, t2), t2 === this._recent && (this._recent = this._last), Da(this));
          }, e2.totalTime = function totalTime(t2, e3) {
            return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = la(Lt.time - (0 < this._ts ? t2 / this._ts : (this.totalDuration() - t2) / -this._ts))), i2.prototype.totalTime.call(this, t2, e3), this._forcing = 0, this) : this._tTime;
          }, e2.addLabel = function addLabel(t2, e3) {
            return this.labels[t2] = Ot(this, e3), this;
          }, e2.removeLabel = function removeLabel(t2) {
            return delete this.labels[t2], this;
          }, e2.addPause = function addPause(t2, e3, r2) {
            var i3 = te.delayedCall(0, e3 || V, r2);
            return i3.data = "isPause", this._hasPause = 1, Na(this, i3, Ot(this, t2));
          }, e2.removePause = function removePause(t2) {
            var e3 = this._first;
            for (t2 = Ot(this, t2); e3; ) e3._start === t2 && "isPause" === e3.data && Ca(e3), e3 = e3._next;
          }, e2.killTweensOf = function killTweensOf(t2, e3, r2) {
            for (var i3 = this.getTweensOf(t2, r2), n2 = i3.length; n2--; ) Zt !== i3[n2] && i3[n2].kill(t2, e3);
            return this;
          }, e2.getTweensOf = function getTweensOf(e3, r2) {
            for (var i3, n2 = [], a2 = Pt(e3), s2 = this._first, o2 = t(r2); s2; ) s2 instanceof te ? na(s2._targets, a2) && (o2 ? (!Zt || s2._initted && s2._ts) && s2.globalTime(0) <= r2 && s2.globalTime(s2.totalDuration()) > r2 : !r2 || s2.isActive()) && n2.push(s2) : (i3 = s2.getTweensOf(a2, r2)).length && n2.push.apply(n2, i3), s2 = s2._next;
            return n2;
          }, e2.tweenTo = function tweenTo(t2, e3) {
            e3 = e3 || {};
            var r2, i3 = this, n2 = Ot(i3, t2), a2 = e3.startAt, s2 = e3.onStart, o2 = e3.onStartParams, u2 = e3.immediateRender, h2 = te.to(i3, ta({ ease: e3.ease || "none", lazy: false, immediateRender: false, time: n2, overwrite: "auto", duration: e3.duration || Math.abs((n2 - (a2 && "time" in a2 ? a2.time : i3._time)) / i3.timeScale()) || X, onStart: function onStart() {
              if (i3.pause(), !r2) {
                var t3 = e3.duration || Math.abs((n2 - (a2 && "time" in a2 ? a2.time : i3._time)) / i3.timeScale());
                h2._dur !== t3 && Ua(h2, t3, 0, 1).render(h2._time, true, true), r2 = 1;
              }
              s2 && s2.apply(h2, o2 || []);
            } }, e3));
            return u2 ? h2.render(0) : h2;
          }, e2.tweenFromTo = function tweenFromTo(t2, e3, r2) {
            return this.tweenTo(e3, ta({ startAt: { time: Ot(this, t2) } }, r2));
          }, e2.recent = function recent() {
            return this._recent;
          }, e2.nextLabel = function nextLabel(t2) {
            return void 0 === t2 && (t2 = this._time), ub(this, Ot(this, t2));
          }, e2.previousLabel = function previousLabel(t2) {
            return void 0 === t2 && (t2 = this._time), ub(this, Ot(this, t2), 1);
          }, e2.currentLabel = function currentLabel(t2) {
            return arguments.length ? this.seek(t2, true) : this.previousLabel(this._time + X);
          }, e2.shiftChildren = function shiftChildren(t2, e3, r2) {
            void 0 === r2 && (r2 = 0);
            var i3, n2 = this._first, a2 = this.labels;
            for (t2 = la(t2); n2; ) n2._start >= r2 && (n2._start += t2, n2._end += t2), n2 = n2._next;
            if (e3) for (i3 in a2) a2[i3] >= r2 && (a2[i3] += t2);
            return Da(this);
          }, e2.invalidate = function invalidate(t2) {
            var e3 = this._first;
            for (this._lock = 0; e3; ) e3.invalidate(t2), e3 = e3._next;
            return i2.prototype.invalidate.call(this, t2);
          }, e2.clear = function clear(t2) {
            void 0 === t2 && (t2 = true);
            for (var e3, r2 = this._first; r2; ) e3 = r2._next, this.remove(r2), r2 = e3;
            return this._dp && (this._time = this._tTime = this._pTime = 0), t2 && (this.labels = {}), Da(this);
          }, e2.totalDuration = function totalDuration(t2) {
            var e3, r2, i3, n2 = 0, a2 = this, s2 = a2._last, o2 = q;
            if (arguments.length) return a2.timeScale((a2._repeat < 0 ? a2.duration() : a2.totalDuration()) / (a2.reversed() ? -t2 : t2));
            if (a2._dirty) {
              for (i3 = a2.parent; s2; ) e3 = s2._prev, s2._dirty && s2.totalDuration(), o2 < (r2 = s2._start) && a2._sort && s2._ts && !a2._lock ? (a2._lock = 1, Na(a2, s2, r2 - s2._delay, 1)._lock = 0) : o2 = r2, r2 < 0 && s2._ts && (n2 -= r2, (!i3 && !a2._dp || i3 && i3.smoothChildTiming) && (a2._start += la(r2 / a2._ts), a2._time -= r2, a2._tTime -= r2), a2.shiftChildren(-r2, false, -Infinity), o2 = 0), s2._end > n2 && s2._ts && (n2 = s2._end), s2 = e3;
              Ua(a2, a2 === I && a2._time > n2 ? a2._time : n2, 1, 1), a2._dirty = 0;
            }
            return a2._tDur;
          }, Timeline.updateRoot = function updateRoot(t2) {
            if (I._ts && (qa(I, Ja(t2, I)), f = Lt.frame), Lt.frame >= vt) {
              vt += Y.autoSleep || 120;
              var e3 = I._first;
              if ((!e3 || !e3._ts) && Y.autoSleep && Lt._listeners.length < 2) {
                for (; e3 && !e3._ts; ) e3 = e3._next;
                e3 || Lt.sleep();
              }
            }
          }, Timeline;
        })(Xt);
        ta(Gt.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
        function cc(t2, e2, i2, n2, a2, o2) {
          var u2, h2, l2, f2;
          if (mt[t2] && false !== (u2 = new mt[t2]()).init(a2, u2.rawVars ? e2[t2] : (function _processVars(t3, e3, i3, n3, a3) {
            if (s(t3) && (t3 = Qt(t3, a3, e3, i3, n3)), !v(t3) || t3.style && t3.nodeType || K(t3) || J(t3)) return r(t3) ? Qt(t3, a3, e3, i3, n3) : t3;
            var o3, u3 = {};
            for (o3 in t3) u3[o3] = Qt(t3[o3], a3, e3, i3, n3);
            return u3;
          })(e2[t2], n2, a2, o2, i2), i2, n2, o2) && (i2._pt = h2 = new we(i2._pt, a2, t2, 0, 1, u2.render, u2, 0, u2.priority), i2 !== c)) for (l2 = i2._ptLookup[i2._targets.indexOf(a2)], f2 = u2._props.length; f2--; ) l2[u2._props[f2]] = h2;
          return u2;
        }
        function ic(t2, r2, e2, i2) {
          var n2, a2, s2 = r2.ease || i2 || "power1.inOut";
          if (K(r2)) a2 = e2[t2] || (e2[t2] = []), r2.forEach(function(t3, e3) {
            return a2.push({ t: e3 / (r2.length - 1) * 100, v: t3, e: s2 });
          });
          else for (n2 in r2) a2 = e2[n2] || (e2[n2] = []), "ease" === n2 || a2.push({ t: parseFloat(t2), v: r2[n2], e: s2 });
        }
        var Zt, Wt, Ht = function _addPropTween(t2, e2, i2, n2, a2, o2, u2, h2, l2, f2) {
          s(n2) && (n2 = n2(a2 || 0, t2, o2));
          var c2, d2 = t2[e2], p2 = "get" !== i2 ? i2 : s(d2) ? l2 ? t2[e2.indexOf("set") || !s(t2["get" + e2.substr(3)]) ? e2 : "get" + e2.substr(3)](l2) : t2[e2]() : d2, _2 = s(d2) ? l2 ? se : ae : ie;
          if (r(n2) && (~n2.indexOf("random(") && (n2 = rb(n2)), "=" === n2.charAt(1) && (!(c2 = ma(p2, n2) + (_a(p2) || 0)) && 0 !== c2 || (n2 = c2))), !f2 || p2 !== n2 || Wt) return isNaN(p2 * n2) || "" === n2 ? (d2 || e2 in t2 || S(e2, n2), function _addComplexStringPropTween(t3, e3, r2, i3, n3, a3, s2) {
            var o3, u3, h3, l3, f3, c3, d3, p3, _3 = new we(this._pt, t3, e3, 0, 1, pe, null, n3), m2 = 0, g2 = 0;
            for (_3.b = r2, _3.e = i3, r2 += "", (d3 = ~(i3 += "").indexOf("random(")) && (i3 = rb(i3)), a3 && (a3(p3 = [r2, i3], t3, e3), r2 = p3[0], i3 = p3[1]), u3 = r2.match(at) || []; o3 = at.exec(i3); ) l3 = o3[0], f3 = i3.substring(m2, o3.index), h3 ? h3 = (h3 + 1) % 5 : "rgba(" === f3.substr(-5) && (h3 = 1), l3 !== u3[g2++] && (c3 = parseFloat(u3[g2 - 1]) || 0, _3._pt = { _next: _3._pt, p: f3 || 1 === g2 ? f3 : ",", s: c3, c: "=" === l3.charAt(1) ? ma(c3, l3) - c3 : parseFloat(l3) - c3, m: h3 && h3 < 4 ? Math.round : 0 }, m2 = at.lastIndex);
            return _3.c = m2 < i3.length ? i3.substring(m2, i3.length) : "", _3.fp = s2, (st.test(i3) || d3) && (_3.e = 0), this._pt = _3;
          }.call(this, t2, e2, p2, n2, _2, h2 || Y.stringFilter, l2)) : (c2 = new we(this._pt, t2, e2, +p2 || 0, n2 - (p2 || 0), "boolean" == typeof d2 ? de : fe, 0, _2), l2 && (c2.fp = l2), u2 && c2.modifier(u2, this, t2), this._pt = c2);
        }, $t = function _initTween(t2, e2, r2) {
          var i2, n2, a2, s2, o2, u2, h2, l2, f2, c2, d2, p2, _2, m2 = t2.vars, g2 = m2.ease, v2 = m2.startAt, y2 = m2.immediateRender, T2 = m2.lazy, b2 = m2.onUpdate, x2 = m2.runBackwards, k2 = m2.yoyoEase, O2 = m2.keyframes, M2 = m2.autoRevert, C2 = t2._dur, P2 = t2._startAt, S2 = t2._targets, A2 = t2.parent, D2 = A2 && "nested" === A2.data ? A2.vars.targets : S2, z2 = "auto" === t2._overwrite && !F, R2 = t2.timeline, E2 = m2.easeReverse || k2;
          if (!R2 || O2 && g2 || (g2 = "none"), t2._ease = jt(g2, j.ease), t2._rEase = E2 && (jt(E2) || t2._ease), t2._from = !R2 && !!m2.runBackwards, t2._from && (t2.ratio = 1), !R2 || O2 && !m2.stagger) {
            if (p2 = (l2 = S2[0] ? ha(S2[0]).harness : 0) && m2[l2.prop], i2 = xa(m2, dt), P2 && (P2._zTime < 0 && P2.progress(1), e2 < 0 && x2 && y2 && !M2 ? P2.render(-1, true) : P2.revert(x2 && C2 ? ft : lt), P2._lazy = 0), v2) {
              if (Ca(t2._startAt = te.set(S2, ta({ data: "isStart", overwrite: false, parent: A2, immediateRender: true, lazy: !P2 && w(T2), startAt: null, delay: 0, onUpdate: b2 && function() {
                return At(t2, "onUpdate");
              }, stagger: 0 }, v2))), t2._startAt._dp = 0, t2._startAt._sat = t2, e2 < 0 && (L || !y2 && !M2) && t2._startAt.revert(ft), y2 && C2 && e2 <= 0 && r2 <= 0) return void (e2 && (t2._zTime = e2));
            } else if (x2 && C2 && !P2) if (e2 && (y2 = false), a2 = ta({ overwrite: false, data: "isFromStart", lazy: y2 && !P2 && w(T2), immediateRender: y2, stagger: 0, parent: A2 }, i2), p2 && (a2[l2.prop] = p2), Ca(t2._startAt = te.set(S2, a2)), t2._startAt._dp = 0, t2._startAt._sat = t2, e2 < 0 && (L ? t2._startAt.revert(ft) : t2._startAt.render(-1, true)), t2._zTime = e2, y2) {
              if (!e2) return;
            } else _initTween(t2._startAt, X, X);
            for (t2._pt = t2._ptCache = 0, T2 = C2 && w(T2) || T2 && !C2, n2 = 0; n2 < S2.length; n2++) {
              if (h2 = (o2 = S2[n2])._gsap || ga(S2)[n2]._gsap, t2._ptLookup[n2] = c2 = {}, _t[h2.id] && pt.length && oa(), d2 = D2 === S2 ? n2 : D2.indexOf(o2), l2 && false !== (f2 = new l2()).init(o2, p2 || i2, t2, d2, D2) && (t2._pt = s2 = new we(t2._pt, o2, f2.name, 0, 1, f2.render, f2, 0, f2.priority), f2._props.forEach(function(t3) {
                c2[t3] = s2;
              }), f2.priority && (u2 = 1)), !l2 || p2) for (a2 in i2) mt[a2] && (f2 = cc(a2, i2, t2, d2, o2, D2)) ? f2.priority && (u2 = 1) : c2[a2] = s2 = Ht.call(t2, o2, a2, "get", i2[a2], d2, D2, 0, m2.stringFilter);
              t2._op && t2._op[n2] && t2.kill(o2, t2._op[n2]), z2 && t2._pt && (Zt = t2, I.killTweensOf(o2, c2, t2.globalTime(e2)), _2 = !t2.parent, Zt = 0), t2._pt && T2 && (_t[h2.id] = 1);
            }
            u2 && be(t2), t2._onInit && t2._onInit(t2);
          }
          t2._onUpdate = b2, t2._initted = (!t2._op || t2._pt) && !_2, O2 && e2 <= 0 && R2.render(q, true, true);
        }, Qt = function _parseFuncOrString(t2, e2, i2, n2, a2) {
          return s(t2) ? t2.call(e2, i2, n2, a2) : r(t2) && ~t2.indexOf("random(") ? rb(t2) : t2;
        }, Jt = Tt + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Kt = {};
        ja(Jt + ",id,stagger,delay,duration,paused,scrollTrigger", function(t2) {
          return Kt[t2] = 1;
        }), Jt = Jt.split(",");
        var te = (function(E2) {
          function Tween(e3, r2, i2, n2) {
            var a2;
            "number" == typeof r2 && (i2.duration = r2, r2 = i2, i2 = null);
            var s2, o2, u2, h2, l2, f2, c2, d2, p2 = (a2 = E2.call(this, n2 ? r2 : ya(r2)) || this).vars, _2 = p2.duration, m2 = p2.delay, g2 = p2.immediateRender, b2 = p2.stagger, x2 = p2.overwrite, k2 = p2.keyframes, O2 = p2.defaults, M2 = p2.scrollTrigger, C2 = r2.parent || I, P2 = (K(e3) || J(e3) ? t(e3[0]) : "length" in r2) ? [e3] : Pt(e3);
            if (a2._targets = P2.length ? ga(P2) : T("GSAP target " + e3 + " not found. https://gsap.com", !Y.nullTargetWarn) || [], a2._ptLookup = [], a2._overwrite = x2, k2 || b2 || y(_2) || y(m2)) {
              var S2 = (r2 = a2.vars).easeReverse || r2.yoyoEase;
              if ((s2 = a2.timeline = new Gt({ data: "nested", defaults: O2 || {}, targets: C2 && "nested" === C2.data ? C2.vars.targets : P2 })).kill(), s2.parent = s2._dp = _assertThisInitialized(a2), s2._start = 0, b2 || y(_2) || y(m2)) {
                if (h2 = P2.length, c2 = b2 && hb(b2), v(b2)) for (l2 in b2) ~Jt.indexOf(l2) && ((d2 = d2 || {})[l2] = b2[l2]);
                for (o2 = 0; o2 < h2; o2++) (u2 = xa(r2, Kt)).stagger = 0, S2 && (u2.easeReverse = S2), d2 && bt(u2, d2), f2 = P2[o2], u2.duration = +Qt(_2, _assertThisInitialized(a2), o2, f2, P2), u2.delay = (+Qt(m2, _assertThisInitialized(a2), o2, f2, P2) || 0) - a2._delay, !b2 && 1 === h2 && u2.delay && (a2._delay = m2 = u2.delay, a2._start += m2, u2.delay = 0), s2.to(f2, u2, c2 ? c2(o2, f2, P2) : 0), s2._ease = Bt.none;
                s2.duration() ? _2 = m2 = 0 : a2.timeline = 0;
              } else if (k2) {
                ya(ta(s2.vars.defaults, { ease: "none" })), s2._ease = jt(k2.ease || r2.ease || "none");
                var A2, D2, z2, R2 = 0;
                if (K(k2)) k2.forEach(function(t2) {
                  return s2.to(P2, t2, ">");
                }), s2.duration();
                else {
                  for (l2 in u2 = {}, k2) "ease" === l2 || "easeEach" === l2 || ic(l2, k2[l2], u2, k2.easeEach);
                  for (l2 in u2) for (A2 = u2[l2].sort(function(t2, e4) {
                    return t2.t - e4.t;
                  }), o2 = R2 = 0; o2 < A2.length; o2++) (z2 = { ease: (D2 = A2[o2]).e, duration: (D2.t - (o2 ? A2[o2 - 1].t : 0)) / 100 * _2 })[l2] = D2.v, s2.to(P2, z2, R2), R2 += z2.duration;
                  s2.duration() < _2 && s2.to({}, { duration: _2 - s2.duration() });
                }
              }
              _2 || a2.duration(_2 = s2.duration());
            } else a2.timeline = 0;
            return true !== x2 || F || (Zt = _assertThisInitialized(a2), I.killTweensOf(P2), Zt = 0), Na(C2, _assertThisInitialized(a2), i2), r2.reversed && a2.reverse(), r2.paused && a2.paused(true), (g2 || !_2 && !k2 && a2._start === la(C2._time) && w(g2) && (function _hasNoPausedAncestors(t2) {
              return !t2 || t2._ts && _hasNoPausedAncestors(t2.parent);
            })(_assertThisInitialized(a2)) && "nested" !== C2.data) && (a2._tTime = -X, a2.render(Math.max(0, -m2) || 0)), M2 && Oa(_assertThisInitialized(a2), M2), a2;
          }
          _inheritsLoose(Tween, E2);
          var e2 = Tween.prototype;
          return e2.render = function render(t2, e3, r2) {
            var i2, n2, a2, s2, o2, u2, h2, l2, f2 = this._time, c2 = this._tDur, d2 = this._dur, p2 = t2 < 0, _2 = c2 - X < t2 && !p2 ? c2 : t2 < X ? 0 : t2;
            if (d2) {
              if (_2 !== this._tTime || !t2 || r2 || !this._initted && this._tTime || this._startAt && this._zTime < 0 != p2 || this._lazy) {
                if (i2 = _2, l2 = this.timeline, this._repeat) {
                  if (s2 = d2 + this._rDelay, this._repeat < -1 && p2) return this.totalTime(100 * s2 + t2, e3, r2);
                  if (i2 = la(_2 % s2), _2 === c2 ? (a2 = this._repeat, i2 = d2) : (a2 = ~~(o2 = la(_2 / s2))) && a2 === o2 ? (i2 = d2, a2--) : d2 < i2 && (i2 = d2), (u2 = this._yoyo && 1 & a2) && (i2 = d2 - i2), o2 = wt(this._tTime, s2), i2 === f2 && !r2 && this._initted && a2 === o2) return this._tTime = _2, this;
                  a2 !== o2 && this.vars.repeatRefresh && !u2 && !this._lock && i2 !== s2 && this._initted && (this._lock = r2 = 1, this.render(la(s2 * a2), true).invalidate()._lock = 0);
                }
                if (!this._initted) {
                  if (Pa(this, p2 ? t2 : i2, r2, e3, _2)) return this._tTime = 0, this;
                  if (!(f2 === this._time || r2 && this.vars.repeatRefresh && a2 !== o2)) return this;
                  if (d2 !== this._dur) return this.render(t2, e3, r2);
                }
                if (this._rEase) {
                  var m2 = i2 < f2;
                  if (m2 !== this._inv) {
                    var g2 = m2 ? f2 : d2 - f2;
                    this._inv = m2, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = f2, this._invRecip = g2 ? (m2 ? -1 : 1) / g2 : 0, this._invScale = m2 ? -this.ratio : 1 - this.ratio, this._invEase = m2 ? this._rEase : this._ease;
                  }
                  this.ratio = h2 = this._invRatio + this._invScale * this._invEase((i2 - this._invTime) * this._invRecip);
                } else this.ratio = h2 = this._ease(i2 / d2);
                if (this._from && (this.ratio = h2 = 1 - h2), this._tTime = _2, this._time = i2, !this._act && this._ts && (this._act = 1, this._lazy = 0), !f2 && _2 && !e3 && !o2 && (At(this, "onStart"), this._tTime !== _2)) return this;
                for (n2 = this._pt; n2; ) n2.r(h2, n2.d), n2 = n2._next;
                l2 && l2.render(t2 < 0 ? t2 : l2._dur * l2._ease(i2 / this._dur), e3, r2) || this._startAt && (this._zTime = t2), this._onUpdate && !e3 && (p2 && Fa(this, t2, 0, r2), At(this, "onUpdate")), this._repeat && a2 !== o2 && this.vars.onRepeat && !e3 && this.parent && At(this, "onRepeat"), _2 !== this._tDur && _2 || this._tTime !== _2 || (p2 && !this._onUpdate && Fa(this, t2, 0, true), !t2 && d2 || !(_2 === this._tDur && 0 < this._ts || !_2 && this._ts < 0) || Ca(this, 1), e3 || p2 && !f2 || !(_2 || f2 || u2) || (At(this, _2 === c2 ? "onComplete" : "onReverseComplete", true), !this._prom || _2 < c2 && 0 < this.timeScale() || this._prom()));
              }
            } else !(function _renderZeroDurationTween(t3, e4, r3, i3) {
              var n3, a3, s3, o3 = t3.ratio, u3 = e4 < 0 || !e4 && (!t3._start && (function _parentPlayheadIsBeforeStart(t4) {
                var e5 = t4.parent;
                return e5 && e5._ts && e5._initted && !e5._lock && (e5.rawTime() < 0 || _parentPlayheadIsBeforeStart(e5));
              })(t3) && (t3._initted || !xt(t3)) || (t3._ts < 0 || t3._dp._ts < 0) && !xt(t3)) ? 0 : 1, h3 = t3._rDelay, l3 = 0;
              if (h3 && t3._repeat && (l3 = Mt(0, t3._tDur, e4), a3 = wt(l3, h3), t3._yoyo && 1 & a3 && (u3 = 1 - u3), a3 !== wt(t3._tTime, h3) && (o3 = 1 - u3, t3.vars.repeatRefresh && t3._initted && t3.invalidate())), u3 !== o3 || L || i3 || t3._zTime === X || !e4 && t3._zTime) {
                if (!t3._initted && Pa(t3, e4, i3, r3, l3)) return;
                for (s3 = t3._zTime, t3._zTime = e4 || (r3 ? X : 0), r3 = r3 || e4 && !s3, t3.ratio = u3, t3._from && (u3 = 1 - u3), t3._time = 0, t3._tTime = l3, n3 = t3._pt; n3; ) n3.r(u3, n3.d), n3 = n3._next;
                e4 < 0 && Fa(t3, e4, 0, true), t3._onUpdate && !r3 && At(t3, "onUpdate"), l3 && t3._repeat && !r3 && t3.parent && At(t3, "onRepeat"), (e4 >= t3._tDur || e4 < 0) && t3.ratio === u3 && (u3 && Ca(t3, 1), r3 || L || (At(t3, u3 ? "onComplete" : "onReverseComplete", true), t3._prom && t3._prom()));
              } else t3._zTime || (t3._zTime = e4);
            })(this, t2, e3, r2);
            return this;
          }, e2.targets = function targets() {
            return this._targets;
          }, e2.invalidate = function invalidate(t2) {
            return t2 && this.vars.runBackwards || (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(t2), E2.prototype.invalidate.call(this, t2);
          }, e2.resetTo = function resetTo(t2, e3, r2, i2, n2) {
            d || Lt.wake(), this._ts || this.play();
            var a2, s2 = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
            return this._initted || $t(this, s2), a2 = this._ease(s2 / this._dur), (function _updatePropTweens(t3, e4, r3, i3, n3, a3, s3, o2) {
              var u2, h2, l2, f2, c2 = (t3._pt && t3._ptCache || (t3._ptCache = {}))[e4];
              if (!c2) for (c2 = t3._ptCache[e4] = [], l2 = t3._ptLookup, f2 = t3._targets.length; f2--; ) {
                if ((u2 = l2[f2][e4]) && u2.d && u2.d._pt) for (u2 = u2.d._pt; u2 && u2.p !== e4 && u2.fp !== e4; ) u2 = u2._next;
                if (!u2) return Wt = 1, t3.vars[e4] = "+=0", $t(t3, s3), Wt = 0, o2 ? T(e4 + " not eligible for reset. Try splitting into individual properties") : 1;
                c2.push(u2);
              }
              for (f2 = c2.length; f2--; ) (u2 = (h2 = c2[f2])._pt || h2).s = !i3 && 0 !== i3 || n3 ? u2.s + (i3 || 0) + a3 * u2.c : i3, u2.c = r3 - u2.s, h2.e && (h2.e = ka(r3) + _a(h2.e)), h2.b && (h2.b = u2.s + _a(h2.b));
            })(this, t2, e3, r2, i2, a2, s2, n2) ? this.resetTo(t2, e3, r2, i2, 1) : (La(this, 0), this.parent || Aa(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
          }, e2.kill = function kill(t2, e3) {
            if (void 0 === e3 && (e3 = "all"), !(t2 || e3 && "all" !== e3)) return this._lazy = this._pt = 0, this.parent ? wb(this) : this.scrollTrigger && this.scrollTrigger.kill(!!L), this;
            if (this.timeline) {
              var i2 = this.timeline.totalDuration();
              return this.timeline.killTweensOf(t2, e3, Zt && true !== Zt.vars.overwrite)._first || wb(this), this.parent && i2 !== this.timeline.totalDuration() && Ua(this, this._dur * this.timeline._tDur / i2, 0, 1), this;
            }
            var n2, a2, s2, o2, u2, h2, l2, f2 = this._targets, c2 = t2 ? Pt(t2) : f2, d2 = this._ptLookup, p2 = this._pt;
            if ((!e3 || "all" === e3) && (function _arraysMatch(t3, e4) {
              for (var r2 = t3.length, i3 = r2 === e4.length; i3 && r2-- && t3[r2] === e4[r2]; ) ;
              return r2 < 0;
            })(f2, c2)) return "all" === e3 && (this._pt = 0), wb(this);
            for (n2 = this._op = this._op || [], "all" !== e3 && (r(e3) && (u2 = {}, ja(e3, function(t3) {
              return u2[t3] = 1;
            }), e3 = u2), e3 = (function _addAliasesToVars(t3, e4) {
              var r2, i3, n3, a3, s3 = t3[0] ? ha(t3[0]).harness : 0, o3 = s3 && s3.aliases;
              if (!o3) return e4;
              for (i3 in r2 = bt({}, e4), o3) if (i3 in r2) for (n3 = (a3 = o3[i3].split(",")).length; n3--; ) r2[a3[n3]] = r2[i3];
              return r2;
            })(f2, e3)), l2 = f2.length; l2--; ) if (~c2.indexOf(f2[l2])) for (u2 in a2 = d2[l2], "all" === e3 ? (n2[l2] = e3, o2 = a2, s2 = {}) : (s2 = n2[l2] = n2[l2] || {}, o2 = e3), o2) (h2 = a2 && a2[u2]) && ("kill" in h2.d && true !== h2.d.kill(u2) || Ba(this, h2, "_pt"), delete a2[u2]), "all" !== s2 && (s2[u2] = 1);
            return this._initted && !this._pt && p2 && wb(this), this;
          }, Tween.to = function to(t2, e3, r2) {
            return new Tween(t2, e3, r2);
          }, Tween.from = function from(t2, e3) {
            return Ya(1, arguments);
          }, Tween.delayedCall = function delayedCall(t2, e3, r2, i2) {
            return new Tween(e3, 0, { immediateRender: false, lazy: false, overwrite: false, delay: t2, onComplete: e3, onReverseComplete: e3, onCompleteParams: r2, onReverseCompleteParams: r2, callbackScope: i2 });
          }, Tween.fromTo = function fromTo(t2, e3, r2) {
            return Ya(2, arguments);
          }, Tween.set = function set(t2, e3) {
            return e3.duration = 0, e3.repeatDelay || (e3.repeat = 0), new Tween(t2, e3);
          }, Tween.killTweensOf = function killTweensOf(t2, e3, r2) {
            return I.killTweensOf(t2, e3, r2);
          }, Tween;
        })(Xt);
        ta(te.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 }), ja("staggerTo,staggerFrom,staggerFromTo", function(r2) {
          te[r2] = function() {
            var t2 = new Gt(), e2 = Ct.call(arguments, 0);
            return e2.splice("staggerFromTo" === r2 ? 5 : 4, 0, 0), t2[r2].apply(t2, e2);
          };
        });
        function qc(t2, e2, r2) {
          return t2.setAttribute(e2, r2);
        }
        function yc(t2, e2, r2, i2) {
          i2.mSet(t2, e2, i2.m.call(i2.tween, r2, i2.mt), i2);
        }
        var ie = function _setterPlain(t2, e2, r2) {
          return t2[e2] = r2;
        }, ae = function _setterFunc(t2, e2, r2) {
          return t2[e2](r2);
        }, se = function _setterFuncWithParam(t2, e2, r2, i2) {
          return t2[e2](i2.fp, r2);
        }, ue = function _getSetter(t2, e2) {
          return s(t2[e2]) ? ae : u(t2[e2]) && t2.setAttribute ? qc : ie;
        }, fe = function _renderPlain(t2, e2) {
          return e2.set(e2.t, e2.p, Math.round(1e6 * (e2.s + e2.c * t2)) / 1e6, e2);
        }, de = function _renderBoolean(t2, e2) {
          return e2.set(e2.t, e2.p, !!(e2.s + e2.c * t2), e2);
        }, pe = function _renderComplexString(t2, e2) {
          var r2 = e2._pt, i2 = "";
          if (!t2 && e2.b) i2 = e2.b;
          else if (1 === t2 && e2.e) i2 = e2.e;
          else {
            for (; r2; ) i2 = r2.p + (r2.m ? r2.m(r2.s + r2.c * t2) : Math.round(1e4 * (r2.s + r2.c * t2)) / 1e4) + i2, r2 = r2._next;
            i2 += e2.c;
          }
          e2.set(e2.t, e2.p, i2, e2);
        }, _e = function _renderPropTweens(t2, e2) {
          for (var r2 = e2._pt; r2; ) r2.r(t2, r2.d), r2 = r2._next;
        }, ve = function _addPluginModifier(t2, e2, r2, i2) {
          for (var n2, a2 = this._pt; a2; ) n2 = a2._next, a2.p === i2 && a2.modifier(t2, e2, r2), a2 = n2;
        }, Te = function _killPropTweensOf(t2) {
          for (var e2, r2, i2 = this._pt; i2; ) r2 = i2._next, i2.p === t2 && !i2.op || i2.op === t2 ? Ba(this, i2, "_pt") : i2.dep || (e2 = 1), i2 = r2;
          return !e2;
        }, be = function _sortPropTweensByPriority(t2) {
          for (var e2, r2, i2, n2, a2 = t2._pt; a2; ) {
            for (e2 = a2._next, r2 = i2; r2 && r2.pr > a2.pr; ) r2 = r2._next;
            (a2._prev = r2 ? r2._prev : n2) ? a2._prev._next = a2 : i2 = a2, (a2._next = r2) ? r2._prev = a2 : n2 = a2, a2 = e2;
          }
          t2._pt = i2;
        }, we = (PropTween.prototype.modifier = function modifier(t2, e2, r2) {
          this.mSet = this.mSet || this.set, this.set = yc, this.m = t2, this.mt = r2, this.tween = e2;
        }, PropTween);
        function PropTween(t2, e2, r2, i2, n2, a2, s2, o2, u2) {
          this.t = e2, this.s = i2, this.c = n2, this.p = r2, this.r = a2 || fe, this.d = s2 || this, this.set = o2 || ie, this.pr = u2 || 0, (this._next = t2) && (t2._prev = this);
        }
        ja(Tt + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(t2) {
          return dt[t2] = 1;
        }), ht.TweenMax = ht.TweenLite = te, ht.TimelineLite = ht.TimelineMax = Gt, I = new Gt({ sortChildren: false, defaults: j, autoRemoveChildren: true, id: "root", smoothChildTiming: true }), Y.stringFilter = Ib;
        function Gc(t2) {
          return (Oe[t2] || Me).map(function(t3) {
            return t3();
          });
        }
        function Hc() {
          var t2 = Date.now(), o2 = [];
          2 < t2 - Ce && (Gc("matchMediaInit"), ke.forEach(function(t3) {
            var e2, r2, i2, n2, a2 = t3.queries, s2 = t3.conditions;
            for (r2 in a2) (e2 = h.matchMedia(a2[r2]).matches) && (i2 = 1), e2 !== s2[r2] && (s2[r2] = e2, n2 = 1);
            n2 && (t3.revert(), i2 && o2.push(t3));
          }), Gc("matchMediaRevert"), o2.forEach(function(e2) {
            return e2.onMatch(e2, function(t3) {
              return e2.add(null, t3);
            });
          }), Ce = t2, Gc("matchMedia"));
        }
        var xe, ke = [], Oe = {}, Me = [], Ce = 0, Pe = 0, Se = ((xe = Context.prototype).add = function add(t2, i2, n2) {
          function Lw() {
            var t3, e2 = l, r2 = a2.selector;
            return e2 && e2 !== a2 && e2.data.push(a2), n2 && (a2.selector = fb(n2)), l = a2, t3 = i2.apply(a2, arguments), s(t3) && a2._r.push(t3), l = e2, a2.selector = r2, a2.isReverted = false, t3;
          }
          s(t2) && (n2 = i2, i2 = t2, t2 = s);
          var a2 = this;
          return a2.last = Lw, t2 === s ? Lw(a2, function(t3) {
            return a2.add(null, t3);
          }) : t2 ? a2[t2] = Lw : Lw;
        }, xe.ignore = function ignore(t2) {
          var e2 = l;
          l = null, t2(this), l = e2;
        }, xe.getTweens = function getTweens() {
          var e2 = [];
          return this.data.forEach(function(t2) {
            return t2 instanceof Context ? e2.push.apply(e2, t2.getTweens()) : t2 instanceof te && !(t2.parent && "nested" === t2.parent.data) && e2.push(t2);
          }), e2;
        }, xe.clear = function clear() {
          this._r.length = this.data.length = 0;
        }, xe.kill = function kill(i2, t2) {
          var n2 = this;
          if (i2 ? (function() {
            for (var t3, e3 = n2.getTweens(), r2 = n2.data.length; r2--; ) "isFlip" === (t3 = n2.data[r2]).data && (t3.revert(), t3.getChildren(true, true, false).forEach(function(t4) {
              return e3.splice(e3.indexOf(t4), 1);
            }));
            for (e3.map(function(t4) {
              return { g: t4._dur || t4._delay || t4._sat && !t4._sat.vars.immediateRender ? t4.globalTime(0) : -1 / 0, t: t4 };
            }).sort(function(t4, e4) {
              return e4.g - t4.g || -1 / 0;
            }).forEach(function(t4) {
              return t4.t.revert(i2);
            }), r2 = n2.data.length; r2--; ) (t3 = n2.data[r2]) instanceof Gt ? "nested" !== t3.data && (t3.scrollTrigger && t3.scrollTrigger.revert(), t3.kill()) : t3 instanceof te || !t3.revert || t3.revert(i2);
            n2._r.forEach(function(t4) {
              return t4(i2, n2);
            }), n2.isReverted = true;
          })() : this.data.forEach(function(t3) {
            return t3.kill && t3.kill();
          }), this.clear(), t2) {
            for (var e2 = ke.length; e2--; ) ke[e2].id === this.id && ke.splice(e2, 1);
            this._mqs && this._mqs.forEach(function(t3) {
              return t3.removeListener ? t3.removeListener(Hc) : t3.removeEventListener("change", Hc);
            }), this._mqs = null;
          }
        }, xe.revert = function revert(t2) {
          this.kill(t2 || {});
        }, Context);
        function Context(t2, e2) {
          this.selector = e2 && fb(e2), this.data = [], this._r = [], this.isReverted = false, this.id = Pe++, t2 && this.add(t2);
        }
        var De, Re = ((De = MatchMedia.prototype).add = function add(t2, e2, r2) {
          v(t2) || (t2 = { matches: t2 });
          var i2, n2, a2, s2 = new Se(0, r2 || this.scope), o2 = s2.conditions = {};
          for (n2 in l && !s2.selector && (s2.selector = l.selector), this.contexts.push(s2), e2 = s2.add("onMatch", e2), s2.queries = t2) "all" === n2 ? a2 = 1 : (i2 = h.matchMedia(t2[n2])) && (ke.indexOf(s2) < 0 && ke.push(s2), (o2[n2] = i2.matches) && (a2 = 1), i2.addListener ? i2.addListener(Hc) : i2.addEventListener("change", Hc), (s2._mqs || (s2._mqs = [])).push(i2));
          return a2 && e2(s2, function(t3) {
            return s2.add(null, t3);
          }), this;
        }, De.revert = function revert(t2) {
          this.kill(t2 || {});
        }, De.kill = function kill(e2) {
          this.contexts.forEach(function(t2) {
            return t2.kill(e2, true);
          });
        }, MatchMedia);
        function MatchMedia(t2) {
          this.contexts = [], this.scope = t2, l && l.data.push(this);
        }
        var Ee = { registerPlugin: function registerPlugin() {
          for (var t2 = arguments.length, e2 = new Array(t2), r2 = 0; r2 < t2; r2++) e2[r2] = arguments[r2];
          e2.forEach(function(t3) {
            return zb(t3);
          });
        }, timeline: function timeline(t2) {
          return new Gt(t2);
        }, getTweensOf: function getTweensOf(t2, e2) {
          return I.getTweensOf(t2, e2);
        }, getProperty: function getProperty(i2, t2, e2, n2) {
          r(i2) && (i2 = Pt(i2)[0]);
          var a2 = ha(i2 || {}).get, s2 = e2 ? sa : ra;
          return "native" === e2 && (e2 = ""), i2 ? t2 ? s2((mt[t2] && mt[t2].get || a2)(i2, t2, e2, n2)) : function(t3, e3, r2) {
            return s2((mt[t3] && mt[t3].get || a2)(i2, t3, e3, r2));
          } : i2;
        }, quickSetter: function quickSetter(r2, e2, i2) {
          if (1 < (r2 = Pt(r2)).length) {
            var n2 = r2.map(function(t2) {
              return Fe.quickSetter(t2, e2, i2);
            }), a2 = n2.length;
            return function(t2) {
              for (var e3 = a2; e3--; ) n2[e3](t2);
            };
          }
          r2 = r2[0] || {};
          var s2 = mt[e2], o2 = ha(r2), u2 = o2.harness && (o2.harness.aliases || {})[e2] || e2, h2 = s2 ? function(t2) {
            var e3 = new s2();
            c._pt = 0, e3.init(r2, i2 ? t2 + i2 : t2, c, 0, [r2]), e3.render(1, e3), c._pt && _e(1, c);
          } : o2.set(r2, u2);
          return s2 ? h2 : function(t2) {
            return h2(r2, u2, i2 ? t2 + i2 : t2, o2, 1);
          };
        }, quickTo: function quickTo(t2, i2, e2) {
          function ey(t3, e3, r3) {
            return n2.resetTo(i2, t3, e3, r3);
          }
          var r2, n2 = Fe.to(t2, ta(((r2 = {})[i2] = "+=0.1", r2.paused = true, r2.stagger = 0, r2), e2 || {}));
          return ey.tween = n2, ey;
        }, isTweening: function isTweening(t2) {
          return 0 < I.getTweensOf(t2, true).length;
        }, defaults: function defaults(t2) {
          return t2 && t2.ease && (t2.ease = jt(t2.ease, j.ease)), wa(j, t2 || {});
        }, config: function config(t2) {
          return wa(Y, t2 || {});
        }, registerEffect: function registerEffect(t2) {
          var i2 = t2.name, n2 = t2.effect, e2 = t2.plugins, a2 = t2.defaults, r2 = t2.extendTimeline;
          (e2 || "").split(",").forEach(function(t3) {
            return t3 && !mt[t3] && !ht[t3] && T(i2 + " effect requires " + t3 + " plugin.");
          }), gt[i2] = function(t3, e3, r3) {
            return n2(Pt(t3), ta(e3 || {}, a2), r3);
          }, r2 && (Gt.prototype[i2] = function(t3, e3, r3) {
            return this.add(gt[i2](t3, v(e3) ? e3 : (r3 = e3) && {}, this), r3);
          });
        }, registerEase: function registerEase(t2, e2) {
          Bt[t2] = jt(e2);
        }, parseEase: function parseEase(t2, e2) {
          return arguments.length ? jt(t2, e2) : Bt;
        }, getById: function getById(t2) {
          return I.getById(t2);
        }, exportRoot: function exportRoot(t2, e2) {
          void 0 === t2 && (t2 = {});
          var r2, i2, n2 = new Gt(t2);
          for (n2.smoothChildTiming = w(t2.smoothChildTiming), I.remove(n2), n2._dp = 0, n2._time = n2._tTime = I._time, r2 = I._first; r2; ) i2 = r2._next, !e2 && !r2._dur && r2 instanceof te && r2.vars.onComplete === r2._targets[0] || Na(n2, r2, r2._start - r2._delay), r2 = i2;
          return Na(I, n2, 0), n2;
        }, context: function context(t2, e2) {
          return t2 ? new Se(t2, e2) : l;
        }, matchMedia: function matchMedia2(t2) {
          return new Re(t2);
        }, matchMediaRefresh: function matchMediaRefresh() {
          return ke.forEach(function(t2) {
            var e2, r2, i2 = t2.conditions;
            for (r2 in i2) i2[r2] && (i2[r2] = false, e2 = 1);
            e2 && t2.revert();
          }) || Hc();
        }, addEventListener: function addEventListener(t2, e2) {
          var r2 = Oe[t2] || (Oe[t2] = []);
          ~r2.indexOf(e2) || r2.push(e2);
        }, removeEventListener: function removeEventListener(t2, e2) {
          var r2 = Oe[t2], i2 = r2 && r2.indexOf(e2);
          0 <= i2 && r2.splice(i2, 1);
        }, utils: { wrap: function wrap(e2, t2, r2) {
          var i2 = t2 - e2;
          return K(e2) ? ob(e2, wrap(0, e2.length), t2) : Za(r2, function(t3) {
            return (i2 + (t3 - e2) % i2) % i2 + e2;
          });
        }, wrapYoyo: function wrapYoyo(e2, t2, r2) {
          var i2 = t2 - e2, n2 = 2 * i2;
          return K(e2) ? ob(e2, wrapYoyo(0, e2.length - 1), t2) : Za(r2, function(t3) {
            return e2 + (i2 < (t3 = (n2 + (t3 - e2) % n2) % n2 || 0) ? n2 - t3 : t3);
          });
        }, distribute: hb, random: kb, snap: jb, normalize: function normalize(t2, e2, r2) {
          return St(t2, e2, 0, 1, r2);
        }, getUnit: _a, clamp: function clamp(e2, r2, t2) {
          return Za(t2, function(t3) {
            return Mt(e2, r2, t3);
          });
        }, splitColor: Db, toArray: Pt, selector: fb, mapRange: St, pipe: function pipe() {
          for (var t2 = arguments.length, e2 = new Array(t2), r2 = 0; r2 < t2; r2++) e2[r2] = arguments[r2];
          return function(t3) {
            return e2.reduce(function(t4, e3) {
              return e3(t4);
            }, t3);
          };
        }, unitize: function unitize(e2, r2) {
          return function(t2) {
            return e2(parseFloat(t2)) + (r2 || _a(t2));
          };
        }, interpolate: function interpolate(e2, i2, t2, n2) {
          var a2 = isNaN(e2 + i2) ? 0 : function(t3) {
            return (1 - t3) * e2 + t3 * i2;
          };
          if (!a2) {
            var s2, o2, u2, h2, l2, f2 = r(e2), c2 = {};
            if (true === t2 && (n2 = 1) && (t2 = null), f2) e2 = { p: e2 }, i2 = { p: i2 };
            else if (K(e2) && !K(i2)) {
              for (u2 = [], h2 = e2.length, l2 = h2 - 2, o2 = 1; o2 < h2; o2++) u2.push(interpolate(e2[o2 - 1], e2[o2]));
              h2--, a2 = function func(t3) {
                t3 *= h2;
                var e3 = Math.min(l2, ~~t3);
                return u2[e3](t3 - e3);
              }, t2 = i2;
            } else n2 || (e2 = bt(K(e2) ? [] : {}, e2));
            if (!u2) {
              for (s2 in i2) Ht.call(c2, e2, s2, "get", i2[s2]);
              a2 = function func(t3) {
                return _e(t3, c2) || (f2 ? e2.p : e2);
              };
            }
          }
          return Za(t2, a2);
        }, shuffle: gb }, install: R, effects: gt, ticker: Lt, updateRoot: Gt.updateRoot, plugins: mt, globalTimeline: I, core: { PropTween: we, globals: U, Tween: te, Timeline: Gt, Animation: Xt, getCache: ha, _removeLinkedListItem: Ba, reverting: function reverting() {
          return L;
        }, context: function context(t2) {
          return t2 && l && (l.data.push(t2), t2._ctx = l), l;
        }, suppressOverwrites: function suppressOverwrites(t2) {
          return F = t2;
        } } };
        ja("to,from,fromTo,delayedCall,set,killTweensOf", function(t2) {
          return Ee[t2] = te[t2];
        }), Lt.add(Gt.updateRoot), c = Ee.to({}, { duration: 0 });
        function Lc(t2, e2) {
          for (var r2 = t2._pt; r2 && r2.p !== e2 && r2.op !== e2 && r2.fp !== e2; ) r2 = r2._next;
          return r2;
        }
        function Nc(t2, a2) {
          return { name: t2, headless: 1, rawVars: 1, init: function init(t3, n2, e2) {
            e2._onInit = function(t4) {
              var e3, i2;
              if (r(n2) && (e3 = {}, ja(n2, function(t5) {
                return e3[t5] = 1;
              }), n2 = e3), a2) {
                for (i2 in e3 = {}, n2) e3[i2] = a2(n2[i2]);
                n2 = e3;
              }
              !(function _addModifiers(t5, e4) {
                var r2, i3, n3, a3 = t5._targets;
                for (r2 in e4) for (i3 = a3.length; i3--; ) (n3 = (n3 = t5._ptLookup[i3][r2]) && n3.d) && (n3._pt && (n3 = Lc(n3, r2)), n3 && n3.modifier && n3.modifier(e4[r2], t5, a3[i3], r2));
              })(t4, n2);
            };
          } };
        }
        var Fe = Ee.registerPlugin({ name: "attr", init: function init(t2, e2, r2, i2, n2) {
          var a2, s2, o2;
          for (a2 in this.tween = r2, e2) o2 = t2.getAttribute(a2) || "", (s2 = this.add(t2, "setAttribute", (o2 || 0) + "", e2[a2], i2, n2, 0, 0, a2)).op = a2, s2.b = o2, this._props.push(a2);
        }, render: function render(t2, e2) {
          for (var r2 = e2._pt; r2; ) L ? r2.set(r2.t, r2.p, r2.b, r2) : r2.r(t2, r2.d), r2 = r2._next;
        } }, { name: "endArray", headless: 1, init: function init(t2, e2) {
          for (var r2 = e2.length; r2--; ) this.add(t2, r2, t2[r2] || 0, e2[r2], 0, 0, 0, 0, 0, 1);
        } }, Nc("roundProps", ib), Nc("modifiers"), Nc("snap", jb)) || Ee;
        te.version = Gt.version = Fe.version = "3.15.1", o = 1, x() && It();
        function xd(t2, e2) {
          return e2.set(e2.t, e2.p, Math.round(1e4 * (e2.s + e2.c * t2)) / 1e4 + e2.u, e2);
        }
        function yd(t2, e2) {
          return e2.set(e2.t, e2.p, 1 === t2 ? e2.e : Math.round(1e4 * (e2.s + e2.c * t2)) / 1e4 + e2.u, e2);
        }
        function zd(t2, e2) {
          return e2.set(e2.t, e2.p, t2 ? Math.round(1e4 * (e2.s + e2.c * t2)) / 1e4 + e2.u : e2.b, e2);
        }
        function Ad(t2, e2) {
          return e2.set(e2.t, e2.p, 1 === t2 ? e2.e : t2 ? Math.round(1e4 * (e2.s + e2.c * t2)) / 1e4 + e2.u : e2.b, e2);
        }
        function Bd(t2, e2) {
          var r2 = e2.s + e2.c * t2;
          e2.set(e2.t, e2.p, ~~(r2 + (r2 < 0 ? -0.5 : 0.5)) + e2.u, e2);
        }
        function Cd(t2, e2) {
          return e2.set(e2.t, e2.p, t2 ? e2.e : e2.b, e2);
        }
        function Dd(t2, e2) {
          return e2.set(e2.t, e2.p, 1 !== t2 ? e2.b : e2.e, e2);
        }
        function Ed(t2, e2, r2) {
          return t2.style[e2] = r2;
        }
        function Fd(t2, e2, r2) {
          return t2.style.setProperty(e2, r2);
        }
        function Gd(t2, e2, r2) {
          return t2._gsap[e2] = r2;
        }
        function Hd(t2, e2, r2) {
          return t2._gsap.scaleX = t2._gsap.scaleY = r2;
        }
        function Id(t2, e2, r2, i2, n2) {
          var a2 = t2._gsap;
          a2.scaleX = a2.scaleY = r2, a2.renderTransform(n2, a2);
        }
        function Jd(t2, e2, r2, i2, n2) {
          var a2 = t2._gsap;
          a2[e2] = r2, a2.renderTransform(n2, a2);
        }
        function Md(t2, e2) {
          var r2 = this, i2 = this.target, n2 = i2.style, a2 = i2._gsap;
          if (t2 in ur && n2) {
            if (this.tfm = this.tfm || {}, "transform" === t2) return _r.transform.split(",").forEach(function(t3) {
              return Md.call(r2, t3, e2);
            });
            if (~(t2 = _r[t2] || t2).indexOf(",") ? t2.split(",").forEach(function(t3) {
              return r2.tfm[t3] = wr(i2, t3);
            }) : this.tfm[t2] = a2.x ? a2[t2] : wr(i2, t2), t2 === gr && (this.tfm.zOrigin = a2.zOrigin), 0 <= this.props.indexOf(mr)) return;
            a2.svg && (this.svgo = i2.getAttribute("data-svg-origin"), this.props.push(gr, e2, "")), t2 = mr;
          }
          (n2 || e2) && this.props.push(t2, e2, n2[t2]);
        }
        function Nd(t2) {
          t2.translate && (t2.removeProperty("translate"), t2.removeProperty("scale"), t2.removeProperty("rotate"));
        }
        function Od() {
          var t2, e2, r2 = this.props, i2 = this.target, n2 = i2.style, a2 = i2._gsap;
          for (t2 = 0; t2 < r2.length; t2 += 3) r2[t2 + 1] ? 2 === r2[t2 + 1] ? i2[r2[t2]](r2[t2 + 2]) : i2[r2[t2]] = r2[t2 + 2] : r2[t2 + 2] ? n2[r2[t2]] = r2[t2 + 2] : n2.removeProperty("--" === r2[t2].substr(0, 2) ? r2[t2] : r2[t2].replace(cr, "-$1").toLowerCase());
          if (this.tfm) {
            for (e2 in this.tfm) a2[e2] = this.tfm[e2];
            a2.svg && (a2.renderTransform(), i2.setAttribute("data-svg-origin", this.svgo || "")), (t2 = je()) && t2.isStart || n2[mr] || (Nd(n2), a2.zOrigin && n2[gr] && (n2[gr] += " " + a2.zOrigin + "px", a2.zOrigin = 0, a2.renderTransform()), a2.uncache = 1);
          }
        }
        function Pd(t2, e2) {
          var r2 = { target: t2, props: [], revert: Od, save: Md };
          return t2._gsap || Fe.core.getCache(t2), e2 && t2.style && t2.nodeType && e2.split(",").forEach(function(t3) {
            return r2.save(t3);
          }), r2;
        }
        function Rd(t2, e2) {
          var r2 = Ie.createElementNS ? Ie.createElementNS((e2 || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), t2) : Ie.createElement(t2);
          return r2 && r2.style ? r2 : Ie.createElement(t2);
        }
        function Sd(t2, e2, r2) {
          var i2 = getComputedStyle(t2);
          return i2[e2] || i2.getPropertyValue(e2.replace(cr, "-$1").toLowerCase()) || i2.getPropertyValue(e2) || !r2 && Sd(t2, yr(e2) || e2, 1) || "";
        }
        function Vd() {
          /* @__PURE__ */ (function _windowExists() {
            return "undefined" != typeof window;
          })() && window.document && (Le = window, Ie = Le.document, Be = Ie.documentElement, Ue = Rd("div") || { style: {} }, Rd("div"), mr = yr(mr), gr = mr + "Origin", Ue.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Ve = !!yr("perspective"), je = Fe.core.reverting, Ne = 1);
        }
        function Wd(t2) {
          var e2, r2 = t2.ownerSVGElement, i2 = Rd("svg", r2 && r2.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), n2 = t2.cloneNode(true);
          n2.style.display = "block", i2.appendChild(n2), Be.appendChild(i2);
          try {
            e2 = n2.getBBox();
          } catch (t3) {
          }
          return i2.removeChild(n2), Be.removeChild(i2), e2;
        }
        function Xd(t2, e2) {
          for (var r2 = e2.length; r2--; ) if (t2.hasAttribute(e2[r2])) return t2.getAttribute(e2[r2]);
        }
        function Yd(e2) {
          var r2, i2;
          try {
            r2 = e2.getBBox();
          } catch (t2) {
            r2 = Wd(e2), i2 = 1;
          }
          return r2 && (r2.width || r2.height) || i2 || (r2 = Wd(e2)), !r2 || r2.width || r2.x || r2.y ? r2 : { x: +Xd(e2, ["x", "cx", "x1"]) || 0, y: +Xd(e2, ["y", "cy", "y1"]) || 0, width: 0, height: 0 };
        }
        function Zd(t2) {
          return !(!t2.getCTM || t2.parentNode && !t2.ownerSVGElement || !Yd(t2));
        }
        function $d(t2, e2) {
          if (e2) {
            var r2, i2 = t2.style;
            e2 in ur && e2 !== gr && (e2 = mr), i2.removeProperty ? ("ms" !== (r2 = e2.substr(0, 2)) && "webkit" !== e2.substr(0, 6) || (e2 = "-" + e2), i2.removeProperty("--" === r2 ? e2 : e2.replace(cr, "-$1").toLowerCase())) : i2.removeAttribute(e2);
          }
        }
        function _d(t2, e2, r2, i2, n2, a2) {
          var s2 = new we(t2._pt, e2, r2, 0, 1, a2 ? Dd : Cd);
          return (t2._pt = s2).b = i2, s2.e = n2, t2._props.push(r2), s2;
        }
        function ce(t2, e2, r2, i2) {
          var n2, a2, s2, o2, u2 = parseFloat(r2) || 0, h2 = (r2 + "").trim().substr((u2 + "").length) || "px", l2 = Ue.style, f2 = dr.test(e2), c2 = "svg" === t2.tagName.toLowerCase(), d2 = (c2 ? "client" : "offset") + (f2 ? "Width" : "Height"), p2 = "px" === i2, _2 = "%" === i2;
          if (i2 === h2 || !u2 || Tr[i2] || Tr[h2]) return u2;
          if ("px" === h2 || p2 || (u2 = ce(t2, e2, r2, "px")), o2 = t2.getCTM && Zd(t2), (_2 || "%" === h2) && (ur[e2] || ~e2.indexOf("adius"))) return n2 = o2 ? t2.getBBox()[f2 ? "width" : "height"] : t2[d2], ka(_2 ? u2 / n2 * 100 : u2 / 100 * n2);
          if (l2[f2 ? "width" : "height"] = 100 + (p2 ? h2 : i2), a2 = "rem" !== i2 && ~e2.indexOf("adius") || "em" === i2 && t2.appendChild && !c2 ? t2 : t2.parentNode, o2 && (a2 = (t2.ownerSVGElement || {}).parentNode), a2 && a2 !== Ie && a2.appendChild || (a2 = Ie.body), (s2 = a2._gsap) && _2 && s2.width && f2 && s2.time === Lt.time && !s2.uncache) return ka(u2 / s2.width * 100);
          if (!_2 || "height" !== e2 && "width" !== e2) !_2 && "%" !== h2 || br[Sd(a2, "display")] || (l2.position = Sd(t2, "position")), a2 === t2 && (l2.position = "static"), a2.appendChild(Ue), n2 = Ue[d2], a2.removeChild(Ue), l2.position = "absolute";
          else {
            var m2 = t2.style[e2];
            t2.style[e2] = 100 + i2, n2 = t2[d2], m2 ? t2.style[e2] = m2 : $d(t2, e2);
          }
          return f2 && _2 && ((s2 = ha(a2)).time = Lt.time, s2.width = a2[d2]), ka(p2 ? n2 * u2 / 100 : n2 && u2 ? 100 / n2 * u2 : 0);
        }
        function ee(t2, e2, r2, i2) {
          if (!r2 || "none" === r2) {
            var n2 = yr(e2, t2, 1), a2 = n2 && Sd(t2, n2, 1);
            a2 && a2 !== r2 ? (e2 = n2, r2 = a2) : "borderColor" === e2 && (r2 = Sd(t2, "borderTopColor"));
          }
          var s2, o2, u2, h2, l2, f2, c2, d2, p2, _2, m2, g2 = new we(this._pt, t2.style, e2, 0, 1, pe), v2 = 0, y2 = 0;
          if (g2.b = r2, g2.e = i2, r2 += "", "var(--" === (i2 += "").substring(0, 6) && (i2 = Sd(t2, i2.substring(4, i2.indexOf(")")))), "auto" === i2 && (f2 = t2.style[e2], t2.style[e2] = i2, i2 = Sd(t2, e2) || i2, f2 ? t2.style[e2] = f2 : $d(t2, e2)), Ib(s2 = [r2, i2]), i2 = s2[1], u2 = (r2 = s2[0]).match(nt) || [], (i2.match(nt) || []).length) {
            for (; o2 = nt.exec(i2); ) c2 = o2[0], p2 = i2.substring(v2, o2.index), l2 ? l2 = (l2 + 1) % 5 : "rgba(" !== p2.substr(-5) && "hsla(" !== p2.substr(-5) || (l2 = 1), c2 !== (f2 = u2[y2++] || "") && (h2 = parseFloat(f2) || 0, m2 = f2.substr((h2 + "").length), "=" === c2.charAt(1) && (c2 = ma(h2, c2) + m2), d2 = parseFloat(c2), _2 = c2.substr((d2 + "").length), v2 = nt.lastIndex - _2.length, _2 || (_2 = _2 || Y.units[e2] || m2, v2 === i2.length && (i2 += _2, g2.e += _2)), m2 !== _2 && (h2 = ce(t2, e2, f2, _2) || 0), g2._pt = { _next: g2._pt, p: p2 || 1 === y2 ? p2 : ",", s: h2, c: d2 - h2, m: l2 && l2 < 4 || "zIndex" === e2 ? Math.round : 0 });
            g2.c = v2 < i2.length ? i2.substring(v2, i2.length) : "";
          } else g2.r = "display" === e2 && "none" === i2 ? Dd : Cd;
          return st.test(i2) && (g2.e = 0), this._pt = g2;
        }
        function ge(t2) {
          var e2 = t2.split(" "), r2 = e2[0], i2 = e2[1] || "50%";
          return "top" !== r2 && "bottom" !== r2 && "left" !== i2 && "right" !== i2 || (t2 = r2, r2 = i2, i2 = t2), e2[0] = xr[r2] || r2, e2[1] = xr[i2] || i2, e2.join(" ");
        }
        function he(t2, e2) {
          if (e2.tween && e2.tween._time === e2.tween._dur) {
            var r2, i2, n2, a2 = e2.t, s2 = a2.style, o2 = e2.u, u2 = a2._gsap;
            if ("all" === o2 || true === o2) s2.cssText = "", i2 = 1;
            else for (n2 = (o2 = o2.split(",")).length; -1 < --n2; ) r2 = o2[n2], ur[r2] && (i2 = 1, r2 = "transformOrigin" === r2 ? gr : mr), $d(a2, r2);
            i2 && ($d(a2, mr), u2 && (u2.svg && a2.removeAttribute("transform"), s2.scale = s2.rotate = s2.translate = "none", Cr(a2, 1), u2.uncache = 1, Nd(s2)));
          }
        }
        function le(t2) {
          return "matrix(1, 0, 0, 1, 0, 0)" === t2 || "none" === t2 || !t2;
        }
        function me(t2) {
          var e2 = Sd(t2, mr);
          return le(e2) ? Or : e2.substr(7).match(it).map(ka);
        }
        function ne(t2, e2) {
          var r2, i2, n2, a2, s2 = t2._gsap || ha(t2), o2 = t2.style, u2 = me(t2);
          return s2.svg && t2.getAttribute("transform") ? "1,0,0,1,0,0" === (u2 = [(n2 = t2.transform.baseVal.consolidate().matrix).a, n2.b, n2.c, n2.d, n2.e, n2.f]).join(",") ? Or : u2 : (u2 !== Or || t2.offsetParent || t2 === Be || s2.svg || (n2 = o2.display, o2.display = "block", (r2 = t2.parentNode) && (t2.offsetParent || t2.getBoundingClientRect().width) || (a2 = 1, i2 = t2.nextElementSibling, Be.appendChild(t2)), u2 = me(t2), n2 ? o2.display = n2 : $d(t2, "display"), a2 && (i2 ? r2.insertBefore(t2, i2) : r2 ? r2.appendChild(t2) : Be.removeChild(t2))), e2 && 6 < u2.length ? [u2[0], u2[1], u2[4], u2[5], u2[12], u2[13]] : u2);
        }
        function oe(t2, e2, r2, i2, n2, a2) {
          var s2, o2, u2, h2 = t2._gsap, l2 = n2 || ne(t2, true), f2 = h2.xOrigin || 0, c2 = h2.yOrigin || 0, d2 = h2.xOffset || 0, p2 = h2.yOffset || 0, _2 = l2[0], m2 = l2[1], g2 = l2[2], v2 = l2[3], y2 = l2[4], T2 = l2[5], b2 = e2.split(" "), w2 = parseFloat(b2[0]) || 0, x2 = parseFloat(b2[1]) || 0;
          r2 ? l2 !== Or && (o2 = _2 * v2 - m2 * g2) && (u2 = w2 * (-m2 / o2) + x2 * (_2 / o2) - (_2 * T2 - m2 * y2) / o2, w2 = w2 * (v2 / o2) + x2 * (-g2 / o2) + (g2 * T2 - v2 * y2) / o2, x2 = u2) : (w2 = (s2 = Yd(t2)).x + (~b2[0].indexOf("%") ? w2 / 100 * s2.width : w2), x2 = s2.y + (~(b2[1] || b2[0]).indexOf("%") ? x2 / 100 * s2.height : x2)), i2 || false !== i2 && h2.smooth ? (y2 = w2 - f2, T2 = x2 - c2, h2.xOffset = d2 + (y2 * _2 + T2 * g2) - y2, h2.yOffset = p2 + (y2 * m2 + T2 * v2) - T2) : h2.xOffset = h2.yOffset = 0, h2.xOrigin = w2, h2.yOrigin = x2, h2.smooth = !!i2, h2.origin = e2, h2.originIsAbsolute = !!r2, t2.style[gr] = "0px 0px", a2 && (_d(a2, h2, "xOrigin", f2, w2), _d(a2, h2, "yOrigin", c2, x2), _d(a2, h2, "xOffset", d2, h2.xOffset), _d(a2, h2, "yOffset", p2, h2.yOffset)), t2.setAttribute("data-svg-origin", w2 + " " + x2);
        }
        function re(t2, e2, r2) {
          var i2 = _a(e2);
          return ka(parseFloat(e2) + parseFloat(ce(t2, "x", r2 + "px", i2))) + i2;
        }
        function ye(t2, e2, i2, n2, a2) {
          var s2, o2, u2 = 360, h2 = r(a2), l2 = parseFloat(a2) * (h2 && ~a2.indexOf("rad") ? hr : 1) - n2, f2 = n2 + l2 + "deg";
          return h2 && ("short" === (s2 = a2.split("_")[1]) && (l2 %= u2) !== l2 % 180 && (l2 += l2 < 0 ? u2 : -u2), "cw" === s2 && l2 < 0 ? l2 = (l2 + 36e9) % u2 - ~~(l2 / u2) * u2 : "ccw" === s2 && 0 < l2 && (l2 = (l2 - 36e9) % u2 - ~~(l2 / u2) * u2)), t2._pt = o2 = new we(t2._pt, e2, i2, n2, l2, yd), o2.e = f2, o2.u = "deg", t2._props.push(i2), o2;
        }
        function ze(t2, e2) {
          for (var r2 in e2) t2[r2] = e2[r2];
          return t2;
        }
        function Ae(t2, e2, r2) {
          var i2, n2, a2, s2, o2, u2, h2, l2 = ze({}, r2._gsap), f2 = r2.style;
          for (n2 in l2.svg ? (a2 = r2.getAttribute("transform"), r2.setAttribute("transform", ""), f2[mr] = e2, i2 = Cr(r2, 1), $d(r2, mr), r2.setAttribute("transform", a2)) : (a2 = getComputedStyle(r2)[mr], f2[mr] = e2, i2 = Cr(r2, 1), f2[mr] = a2), ur) (a2 = l2[n2]) !== (s2 = i2[n2]) && "perspective,force3D,transformOrigin,svgOrigin".indexOf(n2) < 0 && (o2 = _a(a2) !== (h2 = _a(s2)) ? ce(r2, n2, a2, h2) : parseFloat(a2), u2 = parseFloat(s2), t2._pt = new we(t2._pt, i2, n2, o2, u2 - o2, xd), t2._pt.u = h2 || 0, t2._props.push(n2));
          ze(i2, l2);
        }
        var Le, Ie, Be, Ne, Ue, Ye, je, Ve, qe = Bt.Power0, Xe = Bt.Power1, Ge = Bt.Power2, Ze = Bt.Power3, We = Bt.Power4, He = Bt.Linear, $e = Bt.Quad, Qe = Bt.Cubic, Je = Bt.Quart, Ke = Bt.Quint, tr = Bt.Strong, er = Bt.Elastic, rr = Bt.Back, ir = Bt.SteppedEase, nr = Bt.Bounce, ar = Bt.Sine, sr = Bt.Expo, or = Bt.Circ, ur = {}, hr = 180 / Math.PI, lr = Math.PI / 180, fr = Math.atan2, cr = /([A-Z])/g, dr = /(left|right|width|margin|padding|x)/i, pr = /[\s,\(]\S/, _r = { autoAlpha: "opacity,visibility", scale: "scaleX,scaleY", alpha: "opacity" }, mr = "transform", gr = mr + "Origin", vr = "O,Moz,ms,Ms,Webkit".split(","), yr = function _checkPropPrefix(t2, e2, r2) {
          var i2 = (e2 || Ue).style, n2 = 5;
          if (t2 in i2 && !r2) return t2;
          for (t2 = t2.charAt(0).toUpperCase() + t2.substr(1); n2-- && !(vr[n2] + t2 in i2); ) ;
          return n2 < 0 ? null : (3 === n2 ? "ms" : 0 <= n2 ? vr[n2] : "") + t2;
        }, Tr = { deg: 1, rad: 1, turn: 1 }, br = { grid: 1, flex: 1 }, wr = function _get(t2, e2, r2, i2) {
          var n2;
          return Ne || Vd(), e2 in _r && "transform" !== e2 && ~(e2 = _r[e2]).indexOf(",") && (e2 = e2.split(",")[0]), ur[e2] && "transform" !== e2 ? (n2 = Cr(t2, i2), n2 = "transformOrigin" !== e2 ? n2[e2] : n2.svg ? n2.origin : Pr(Sd(t2, gr)) + " " + n2.zOrigin + "px") : (n2 = t2.style[e2]) && "auto" !== n2 && !i2 && !~(n2 + "").indexOf("calc(") || (n2 = kr[e2] && kr[e2](t2, e2, r2) || Sd(t2, e2) || ia(t2, e2) || ("opacity" === e2 ? 1 : 0)), r2 && !~(n2 + "").trim().indexOf(" ") ? ce(t2, e2, n2, r2) + r2 : n2;
        }, xr = { top: "0%", bottom: "100%", left: "0%", right: "100%", center: "50%" }, kr = { clearProps: function clearProps(t2, e2, r2, i2, n2) {
          if ("isFromStart" !== n2.data) {
            var a2 = t2._pt = new we(t2._pt, e2, r2, 0, 0, he);
            return a2.u = i2, a2.pr = -10, a2.tween = n2, t2._props.push(r2), 1;
          }
        } }, Or = [1, 0, 0, 1, 0, 0], Mr = {}, Cr = function _parseTransform(t2, e2) {
          var r2 = t2._gsap || new qt(t2);
          if ("x" in r2 && !e2 && !r2.uncache) return r2;
          var i2, n2, a2, s2, o2, u2, h2, l2, f2, c2, d2, p2, _2, m2, g2, v2, y2, T2, b2, w2, x2, k2, O2, M2, C2, P2, S2, A2, D2, z2, R2, E2, F2 = t2.style, L2 = r2.scaleX < 0, I2 = "deg", B2 = getComputedStyle(t2), N2 = Sd(t2, gr) || "0";
          return i2 = n2 = a2 = u2 = h2 = l2 = f2 = c2 = d2 = 0, s2 = o2 = 1, r2.svg = !(!t2.getCTM || !Zd(t2)), B2.translate && ("none" === B2.translate && "none" === B2.scale && "none" === B2.rotate || (F2[mr] = ("none" !== B2.translate ? "translate3d(" + (B2.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + ("none" !== B2.rotate ? "rotate(" + B2.rotate + ") " : "") + ("none" !== B2.scale ? "scale(" + B2.scale.split(" ").join(",") + ") " : "") + ("none" !== B2[mr] ? B2[mr] : "")), F2.scale = F2.rotate = F2.translate = "none"), m2 = ne(t2, r2.svg), r2.svg && (M2 = r2.uncache ? (C2 = t2.getBBox(), N2 = r2.xOrigin - C2.x + "px " + (r2.yOrigin - C2.y) + "px", "") : !e2 && t2.getAttribute("data-svg-origin"), oe(t2, M2 || N2, !!M2 || r2.originIsAbsolute, false !== r2.smooth, m2)), p2 = r2.xOrigin || 0, _2 = r2.yOrigin || 0, m2 !== Or && (T2 = m2[0], b2 = m2[1], w2 = m2[2], x2 = m2[3], i2 = k2 = m2[4], n2 = O2 = m2[5], 6 === m2.length ? (s2 = Math.sqrt(T2 * T2 + b2 * b2), o2 = Math.sqrt(x2 * x2 + w2 * w2), u2 = T2 || b2 ? fr(b2, T2) * hr : 0, (f2 = w2 || x2 ? fr(w2, x2) * hr + u2 : 0) && (o2 *= Math.abs(Math.cos(f2 * lr))), r2.svg && (i2 -= p2 - (p2 * T2 + _2 * w2), n2 -= _2 - (p2 * b2 + _2 * x2))) : (E2 = m2[6], z2 = m2[7], S2 = m2[8], A2 = m2[9], D2 = m2[10], R2 = m2[11], i2 = m2[12], n2 = m2[13], a2 = m2[14], h2 = (g2 = fr(E2, D2)) * hr, g2 && (M2 = k2 * (v2 = Math.cos(-g2)) + S2 * (y2 = Math.sin(-g2)), C2 = O2 * v2 + A2 * y2, P2 = E2 * v2 + D2 * y2, S2 = k2 * -y2 + S2 * v2, A2 = O2 * -y2 + A2 * v2, D2 = E2 * -y2 + D2 * v2, R2 = z2 * -y2 + R2 * v2, k2 = M2, O2 = C2, E2 = P2), l2 = (g2 = fr(-w2, D2)) * hr, g2 && (v2 = Math.cos(-g2), R2 = x2 * (y2 = Math.sin(-g2)) + R2 * v2, T2 = M2 = T2 * v2 - S2 * y2, b2 = C2 = b2 * v2 - A2 * y2, w2 = P2 = w2 * v2 - D2 * y2), u2 = (g2 = fr(b2, T2)) * hr, g2 && (M2 = T2 * (v2 = Math.cos(g2)) + b2 * (y2 = Math.sin(g2)), C2 = k2 * v2 + O2 * y2, b2 = b2 * v2 - T2 * y2, O2 = O2 * v2 - k2 * y2, T2 = M2, k2 = C2), h2 && 359.9 < Math.abs(h2) + Math.abs(u2) && (h2 = u2 = 0, l2 = 180 - l2), s2 = ka(Math.sqrt(T2 * T2 + b2 * b2 + w2 * w2)), o2 = ka(Math.sqrt(O2 * O2 + E2 * E2)), g2 = fr(k2, O2), f2 = 2e-4 < Math.abs(g2) ? g2 * hr : 0, d2 = R2 ? 1 / (R2 < 0 ? -R2 : R2) : 0), r2.svg && (M2 = t2.getAttribute("transform"), r2.forceCSS = t2.setAttribute("transform", "") || !le(Sd(t2, mr)), M2 && t2.setAttribute("transform", M2))), 90 < Math.abs(f2) && Math.abs(f2) < 270 && (L2 ? (s2 *= -1, f2 += u2 <= 0 ? 180 : -180, u2 += u2 <= 0 ? 180 : -180) : (o2 *= -1, f2 += f2 <= 0 ? 180 : -180)), e2 = e2 || r2.uncache, r2.x = i2 - ((r2.xPercent = i2 && (!e2 && r2.xPercent || (Math.round(t2.offsetWidth / 2) === Math.round(-i2) ? -50 : 0))) ? t2.offsetWidth * r2.xPercent / 100 : 0) + "px", r2.y = n2 - ((r2.yPercent = n2 && (!e2 && r2.yPercent || (Math.round(t2.offsetHeight / 2) === Math.round(-n2) ? -50 : 0))) ? t2.offsetHeight * r2.yPercent / 100 : 0) + "px", r2.z = a2 + "px", r2.scaleX = ka(s2), r2.scaleY = ka(o2), r2.rotation = ka(u2) + I2, r2.rotationX = ka(h2) + I2, r2.rotationY = ka(l2) + I2, r2.skewX = f2 + I2, r2.skewY = c2 + I2, r2.transformPerspective = d2 + "px", (r2.zOrigin = parseFloat(N2.split(" ")[2]) || !e2 && r2.zOrigin || 0) && (F2[gr] = Pr(N2)), r2.xOffset = r2.yOffset = 0, r2.force3D = Y.force3D, r2.renderTransform = r2.svg ? Er : Ve ? Rr : Sr, r2.uncache = 0, r2;
        }, Pr = function _firstTwoOnly(t2) {
          return (t2 = t2.split(" "))[0] + " " + t2[1];
        }, Sr = function _renderNon3DTransforms(t2, e2) {
          e2.z = "0px", e2.rotationY = e2.rotationX = "0deg", e2.force3D = 0, Rr(t2, e2);
        }, Ar = "0deg", Dr = "0px", zr = ") ", Rr = function _renderCSSTransforms(t2, e2) {
          var r2 = e2 || this, i2 = r2.xPercent, n2 = r2.yPercent, a2 = r2.x, s2 = r2.y, o2 = r2.z, u2 = r2.rotation, h2 = r2.rotationY, l2 = r2.rotationX, f2 = r2.skewX, c2 = r2.skewY, d2 = r2.scaleX, p2 = r2.scaleY, _2 = r2.transformPerspective, m2 = r2.force3D, g2 = r2.target, v2 = r2.zOrigin, y2 = "", T2 = "auto" === m2 && t2 && 1 !== t2 || true === m2;
          if (v2 && (l2 !== Ar || h2 !== Ar)) {
            var b2, w2 = parseFloat(h2) * lr, x2 = Math.sin(w2), k2 = Math.cos(w2);
            w2 = parseFloat(l2) * lr, b2 = Math.cos(w2), a2 = re(g2, a2, x2 * b2 * -v2), s2 = re(g2, s2, -Math.sin(w2) * -v2), o2 = re(g2, o2, k2 * b2 * -v2 + v2);
          }
          _2 !== Dr && (y2 += "perspective(" + _2 + zr), (i2 || n2) && (y2 += "translate(" + i2 + "%, " + n2 + "%) "), !T2 && a2 === Dr && s2 === Dr && o2 === Dr || (y2 += o2 !== Dr || T2 ? "translate3d(" + a2 + ", " + s2 + ", " + o2 + ") " : "translate(" + a2 + ", " + s2 + zr), u2 !== Ar && (y2 += "rotate(" + u2 + zr), h2 !== Ar && (y2 += "rotateY(" + h2 + zr), l2 !== Ar && (y2 += "rotateX(" + l2 + zr), f2 === Ar && c2 === Ar || (y2 += "skew(" + f2 + ", " + c2 + zr), 1 === d2 && 1 === p2 || (y2 += "scale(" + d2 + ", " + p2 + zr), g2.style[mr] = y2 || "translate(0, 0)";
        }, Er = function _renderSVGTransforms(t2, e2) {
          var r2, i2, n2, a2, s2, o2 = e2 || this, u2 = o2.xPercent, h2 = o2.yPercent, l2 = o2.x, f2 = o2.y, c2 = o2.rotation, d2 = o2.skewX, p2 = o2.skewY, _2 = o2.scaleX, m2 = o2.scaleY, g2 = o2.target, v2 = o2.xOrigin, y2 = o2.yOrigin, T2 = o2.xOffset, b2 = o2.yOffset, w2 = o2.forceCSS, x2 = parseFloat(l2), k2 = parseFloat(f2);
          c2 = parseFloat(c2), d2 = parseFloat(d2), (p2 = parseFloat(p2)) && (d2 += p2 = parseFloat(p2), c2 += p2), c2 || d2 ? (c2 *= lr, d2 *= lr, r2 = Math.cos(c2) * _2, i2 = Math.sin(c2) * _2, n2 = Math.sin(c2 - d2) * -m2, a2 = Math.cos(c2 - d2) * m2, d2 && (p2 *= lr, s2 = Math.tan(d2 - p2), n2 *= s2 = Math.sqrt(1 + s2 * s2), a2 *= s2, p2 && (s2 = Math.tan(p2), r2 *= s2 = Math.sqrt(1 + s2 * s2), i2 *= s2)), r2 = ka(r2), i2 = ka(i2), n2 = ka(n2), a2 = ka(a2)) : (r2 = _2, a2 = m2, i2 = n2 = 0), (x2 && !~(l2 + "").indexOf("px") || k2 && !~(f2 + "").indexOf("px")) && (x2 = ce(g2, "x", l2, "px"), k2 = ce(g2, "y", f2, "px")), (v2 || y2 || T2 || b2) && (x2 = ka(x2 + v2 - (v2 * r2 + y2 * n2) + T2), k2 = ka(k2 + y2 - (v2 * i2 + y2 * a2) + b2)), (u2 || h2) && (s2 = g2.getBBox(), x2 = ka(x2 + u2 / 100 * s2.width), k2 = ka(k2 + h2 / 100 * s2.height)), s2 = "matrix(" + r2 + "," + i2 + "," + n2 + "," + a2 + "," + x2 + "," + k2 + ")", g2.setAttribute("transform", s2), w2 && (g2.style[mr] = s2);
        };
        ja("padding,margin,Width,Radius", function(e2, r2) {
          var t2 = "Right", i2 = "Bottom", n2 = "Left", o2 = (r2 < 3 ? ["Top", t2, i2, n2] : ["Top" + n2, "Top" + t2, i2 + t2, i2 + n2]).map(function(t3) {
            return r2 < 2 ? e2 + t3 : "border" + t3 + e2;
          });
          kr[1 < r2 ? "border" + e2 : e2] = function(e3, t3, r3, i3, n3) {
            var a2, s2;
            if (arguments.length < 4) return a2 = o2.map(function(t4) {
              return wr(e3, t4, r3);
            }), 5 === (s2 = a2.join(" ")).split(a2[0]).length ? a2[0] : s2;
            a2 = (i3 + "").split(" "), s2 = {}, o2.forEach(function(t4, e4) {
              return s2[t4] = a2[e4] = a2[e4] || a2[(e4 - 1) / 2 | 0];
            }), e3.init(t3, s2, n3);
          };
        });
        var Fr, Lr, Ir, Br = { name: "css", register: Vd, targetTest: function targetTest(t2) {
          return t2.style && t2.nodeType;
        }, init: function init(t2, e2, i2, n2, a2) {
          var s2, o2, u2, h2, l2, f2, c2, d2, p2, _2, m2, g2, v2, y2, T2, b2, w2, x2 = this._props, k2 = t2.style, O2 = i2.vars.startAt;
          for (c2 in Ne || Vd(), this.styles = this.styles || Pd(t2), b2 = this.styles.props, this.tween = i2, e2) if ("autoRound" !== c2 && (o2 = e2[c2], !mt[c2] || !cc(c2, e2, i2, n2, t2, a2))) {
            if (l2 = typeof o2, f2 = kr[c2], "function" === l2 && (l2 = typeof (o2 = o2.call(i2, n2, t2, a2))), "string" === l2 && ~o2.indexOf("random(") && (o2 = rb(o2)), f2) f2(this, t2, c2, o2, i2) && (T2 = 1);
            else if ("--" === c2.substr(0, 2)) s2 = (getComputedStyle(t2).getPropertyValue(c2) + "").trim(), o2 += "", Et.lastIndex = 0, Et.test(s2) || (d2 = _a(s2), (p2 = _a(o2)) ? d2 !== p2 && (s2 = ce(t2, c2, s2, p2) + p2) : d2 && (o2 += d2)), this.add(k2, "setProperty", s2, o2, n2, a2, 0, 0, c2), x2.push(c2), b2.push(c2, 0, k2[c2]);
            else if ("undefined" !== l2) {
              if (O2 && c2 in O2 ? (s2 = "function" == typeof O2[c2] ? O2[c2].call(i2, n2, t2, a2) : O2[c2], r(s2) && ~s2.indexOf("random(") && (s2 = rb(s2)), _a(s2 + "") || "auto" === s2 || (s2 += Y.units[c2] || _a(wr(t2, c2)) || ""), "=" === (s2 + "").charAt(1) && (s2 = wr(t2, c2))) : s2 = wr(t2, c2), h2 = parseFloat(s2), (_2 = "string" === l2 && "=" === o2.charAt(1) && o2.substr(0, 2)) && (o2 = o2.substr(2)), u2 = parseFloat(o2), c2 in _r && ("autoAlpha" === c2 && (1 === h2 && "hidden" === wr(t2, "visibility") && u2 && (h2 = 0), b2.push("visibility", 0, k2.visibility), _d(this, k2, "visibility", h2 ? "inherit" : "hidden", u2 ? "inherit" : "hidden", !u2)), "scale" !== c2 && "transform" !== c2 && ~(c2 = _r[c2]).indexOf(",") && (c2 = c2.split(",")[0])), m2 = c2 in ur) {
                if (this.styles.save(c2), w2 = o2, "string" === l2 && "var(--" === o2.substring(0, 6)) {
                  if ("calc(" === (o2 = Sd(t2, o2.substring(4, o2.indexOf(")")))).substring(0, 5)) {
                    var M2 = t2.style.perspective;
                    t2.style.perspective = o2, o2 = Sd(t2, "perspective"), M2 ? t2.style.perspective = M2 : $d(t2, "perspective");
                  }
                  u2 = parseFloat(o2);
                }
                if (g2 || ((v2 = t2._gsap).renderTransform && !e2.parseTransform || Cr(t2, e2.parseTransform), y2 = false !== e2.smoothOrigin && v2.smooth, (g2 = this._pt = new we(this._pt, k2, mr, 0, 1, v2.renderTransform, v2, 0, -1)).dep = 1), "scale" === c2) this._pt = new we(this._pt, v2, "scaleY", v2.scaleY, (_2 ? ma(v2.scaleY, _2 + u2) : u2) - v2.scaleY || 0, xd), this._pt.u = 0, x2.push("scaleY", c2), c2 += "X";
                else {
                  if ("transformOrigin" === c2) {
                    b2.push(gr, 0, k2[gr]), o2 = ge(o2), v2.svg ? oe(t2, o2, 0, y2, 0, this) : ((p2 = parseFloat(o2.split(" ")[2]) || 0) !== v2.zOrigin && _d(this, v2, "zOrigin", v2.zOrigin, p2), _d(this, k2, c2, Pr(s2), Pr(o2)));
                    continue;
                  }
                  if ("svgOrigin" === c2) {
                    oe(t2, o2, 1, y2, 0, this);
                    continue;
                  }
                  if (c2 in Mr) {
                    ye(this, v2, c2, h2, _2 ? ma(h2, _2 + o2) : o2);
                    continue;
                  }
                  if ("smoothOrigin" === c2) {
                    _d(this, v2, "smooth", v2.smooth, o2);
                    continue;
                  }
                  if ("force3D" === c2) {
                    v2[c2] = o2;
                    continue;
                  }
                  if ("transform" === c2) {
                    Ae(this, o2, t2);
                    continue;
                  }
                }
              } else c2 in k2 || (c2 = yr(c2) || c2);
              if (m2 || (u2 || 0 === u2) && (h2 || 0 === h2) && !pr.test(o2) && c2 in k2) u2 = u2 || 0, (d2 = (s2 + "").substr((h2 + "").length)) !== (p2 = _a(o2) || (c2 in Y.units ? Y.units[c2] : d2)) && (h2 = ce(t2, c2, s2, p2)), this._pt = new we(this._pt, m2 ? v2 : k2, c2, h2, (_2 ? ma(h2, _2 + u2) : u2) - h2, m2 || "px" !== p2 && "zIndex" !== c2 || false === e2.autoRound ? xd : Bd), this._pt.u = p2 || 0, m2 && w2 !== o2 ? (this._pt.b = s2, this._pt.e = w2, this._pt.r = Ad) : d2 !== p2 && "%" !== p2 && (this._pt.b = s2, this._pt.r = zd);
              else if (c2 in k2) ee.call(this, t2, c2, s2, _2 ? _2 + o2 : o2);
              else if (c2 in t2) this.add(t2, c2, s2 || t2[c2], _2 ? _2 + o2 : o2, n2, a2);
              else if ("parseTransform" !== c2) {
                S(c2, o2);
                continue;
              }
              m2 || (c2 in k2 ? b2.push(c2, 0, k2[c2]) : "function" == typeof t2[c2] ? b2.push(c2, 2, t2[c2]()) : b2.push(c2, 1, s2 || t2[c2])), x2.push(c2);
            }
          }
          T2 && be(this);
        }, render: function render(t2, e2) {
          if (e2.tween._time || !je()) for (var r2 = e2._pt; r2; ) r2.r(t2, r2.d), r2 = r2._next;
          else e2.styles.revert();
        }, get: wr, aliases: _r, getSetter: function getSetter(t2, e2, r2) {
          var i2 = _r[e2];
          return i2 && i2.indexOf(",") < 0 && (e2 = i2), e2 in ur && e2 !== gr && (t2._gsap.x || wr(t2, "x")) ? r2 && Ye === r2 ? "scale" === e2 ? Hd : Gd : (Ye = r2 || {}) && ("scale" === e2 ? Id : Jd) : t2.style && !u(t2.style[e2]) ? Ed : ~e2.indexOf("-") ? Fd : ue(t2, e2);
        }, core: { _removeProperty: $d, _getMatrix: ne } };
        Fe.utils.checkPrefix = yr, Fe.core.getStyleSaver = Pd, Ir = ja((Fr = "x,y,z,scale,scaleX,scaleY,xPercent,yPercent") + "," + (Lr = "rotation,rotationX,rotationY,skewX,skewY") + ",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", function(t2) {
          ur[t2] = 1;
        }), ja(Lr, function(t2) {
          Y.units[t2] = "deg", Mr[t2] = 1;
        }), _r[Ir[13]] = Fr + "," + Lr, ja("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY", function(t2) {
          var e2 = t2.split(":");
          _r[e2[1]] = Ir[e2[0]];
        }), ja("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(t2) {
          Y.units[t2] = "px";
        }), Fe.registerPlugin(Br);
        var Nr = Fe.registerPlugin(Br) || Fe, Ur = Nr.core.Tween;
        e.Back = rr, e.Bounce = nr, e.CSSPlugin = Br, e.Circ = or, e.Cubic = Qe, e.Elastic = er, e.Expo = sr, e.Linear = He, e.Power0 = qe, e.Power1 = Xe, e.Power2 = Ge, e.Power3 = Ze, e.Power4 = We, e.Quad = $e, e.Quart = Je, e.Quint = Ke, e.Sine = ar, e.SteppedEase = ir, e.Strong = tr, e.TimelineLite = Gt, e.TimelineMax = Gt, e.TweenLite = te, e.TweenMax = Ur, e.default = Nr, e.gsap = Nr;
        if (typeof window === "undefined" || window !== e) {
          Object.defineProperty(e, "__esModule", { value: true });
        } else {
          delete e.default;
        }
      });
    }
  });

  // userscript-entry.js
  var import_gsap_min = __toESM(require_gsap_min());

  // vendor/mp4box/rolldown-runtime-w6R9maHv.mjs
  var __defProp2 = Object.defineProperty;
  var __exportAll = (all, no_symbols) => {
    let target = {};
    for (var name in all) {
      __defProp2(target, name, {
        get: all[name],
        enumerable: true
      });
    }
    if (!no_symbols) {
      __defProp2(target, Symbol.toStringTag, { value: "Module" });
    }
    return target;
  };

  // vendor/mp4box/styp-9TIZZDLN.mjs
  var MAX_SIZE = Math.pow(2, 32);
  var MAX_UINT32 = Math.pow(2, 32) - 1;
  var TFHD_FLAG_DEFAULT_BASE_IS_MOOF = 131072;
  var TRUN_FLAGS_FLAGS = 1024;
  var TRUN_FLAGS_CTS_OFFSET = 2048;
  var MP4BoxBuffer = class MP4BoxBuffer2 extends ArrayBuffer {
    constructor(byteLength) {
      super(byteLength);
      this.fileStart = 0;
      this.usedBytes = 0;
    }
    static fromArrayBuffer(buffer, fileStart) {
      const mp4BoxBuffer = new MP4BoxBuffer2(buffer.byteLength);
      new Uint8Array(mp4BoxBuffer).set(new Uint8Array(buffer));
      mp4BoxBuffer.fileStart = fileStart;
      return mp4BoxBuffer;
    }
  };
  var DataStream = class DataStream2 {
    static {
      this.ENDIANNESS = new Int8Array(new Int16Array([1]).buffer)[0] > 0 ? 2 : 1;
    }
    /**
    * DataStream reads scalars, arrays and structs of data from an ArrayBuffer.
    * It's like a file-like DataView on steroids.
    *
    * @param arrayBuffer ArrayBuffer to read from.
    * @param byteOffset Offset from arrayBuffer beginning for the DataStream.
    * @param endianness Endianness of the DataStream (default: BIG_ENDIAN).
    */
    constructor(arrayBuffer, byteOffset, endianness) {
      this._byteLength = 0;
      this.failurePosition = 0;
      this._dynamicSize = 1;
      this._byteOffset = byteOffset || 0;
      if (arrayBuffer instanceof ArrayBuffer) this.buffer = MP4BoxBuffer.fromArrayBuffer(arrayBuffer, 0);
      else if (arrayBuffer instanceof DataView) {
        this.dataView = arrayBuffer;
        if (byteOffset) this._byteOffset += byteOffset;
      } else this.buffer = new MP4BoxBuffer(arrayBuffer || 0);
      this.position = 0;
      this.endianness = endianness ? endianness : 1;
    }
    getPosition() {
      return this.position;
    }
    /**
    * Internal function to resize the DataStream buffer when required.
    * @param extra Number of bytes to add to the buffer allocation.
    */
    _realloc(extra) {
      if (!this._dynamicSize) return;
      const req = this._byteOffset + this.position + extra;
      let blen = this._buffer.byteLength;
      if (req <= blen) {
        if (req > this._byteLength) this._byteLength = req;
        return;
      }
      if (blen < 1) blen = 1;
      while (req > blen) blen *= 2;
      const buf = new MP4BoxBuffer(blen);
      const src = new Uint8Array(this._buffer);
      new Uint8Array(buf, 0, src.length).set(src);
      this.buffer = buf;
      this._byteLength = req;
    }
    /**
    * Internal function to trim the DataStream buffer when required.
    * Used for stripping out the extra bytes from the backing buffer when
    * the virtual byteLength is smaller than the buffer byteLength (happens after
    * growing the buffer with writes and not filling the extra space completely).
    */
    _trimAlloc() {
      if (this._byteLength === this._buffer.byteLength) return;
      const buf = new MP4BoxBuffer(this._byteLength);
      const dst = new Uint8Array(buf);
      const src = new Uint8Array(this._buffer, 0, dst.length);
      dst.set(src);
      this.buffer = buf;
    }
    /**
    * Returns the byte length of the DataStream object.
    * @type {number}
    */
    get byteLength() {
      return this._byteLength - this._byteOffset;
    }
    /**
    * Set/get the backing ArrayBuffer of the DataStream object.
    * The setter updates the DataView to point to the new buffer.
    * @type {Object}
    */
    get buffer() {
      this._trimAlloc();
      return this._buffer;
    }
    set buffer(value) {
      this._buffer = value;
      this._dataView = new DataView(value, this._byteOffset);
      this._byteLength = value.byteLength;
    }
    /**
    * Set/get the byteOffset of the DataStream object.
    * The setter updates the DataView to point to the new byteOffset.
    * @type {number}
    */
    get byteOffset() {
      return this._byteOffset;
    }
    set byteOffset(value) {
      this._byteOffset = value;
      this._dataView = new DataView(this._buffer, this._byteOffset);
      this._byteLength = this._buffer.byteLength;
    }
    /**
    * Set/get the byteOffset of the DataStream object.
    * The setter updates the DataView to point to the new byteOffset.
    * @type {number}
    */
    get dataView() {
      return this._dataView;
    }
    set dataView(value) {
      this._byteOffset = value.byteOffset;
      this._buffer = MP4BoxBuffer.fromArrayBuffer(value.buffer, 0);
      this._dataView = new DataView(this._buffer, this._byteOffset);
      this._byteLength = this._byteOffset + value.byteLength;
    }
    /**
    *   Sets the DataStream read/write position to given position.
    *   Clamps between 0 and DataStream length.
    *
    *   @param pos Position to seek to.
    *   @return
    */
    seek(pos) {
      const npos = Math.max(0, Math.min(this.byteLength, pos));
      this.position = isNaN(npos) || !isFinite(npos) ? 0 : npos;
    }
    /**
    * Returns true if the DataStream seek pointer is at the end of buffer and
    * there's no more data to read.
    *
    * @return True if the seek pointer is at the end of the buffer.
    */
    isEof() {
      return this.position >= this._byteLength;
    }
    #isTupleType(type) {
      return Array.isArray(type) && type.length === 3 && type[0] === "[]";
    }
    /**
    * Maps a Uint8Array into the DataStream buffer.
    *
    * Nice for quickly reading in data.
    *
    * @param length Number of elements to map.
    * @param e Endianness of the data to read.
    * @return Uint8Array to the DataStream backing buffer.
    */
    mapUint8Array(length) {
      this._realloc(length * 1);
      const arr = new Uint8Array(this._buffer, this.byteOffset + this.position, length);
      this.position += length * 1;
      return arr;
    }
    /**
    * Reads an Int32Array of desired length and endianness from the DataStream.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return The read Int32Array.
    */
    readInt32Array(length, endianness) {
      length = length === void 0 ? this.byteLength - this.position / 4 : length;
      const arr = new Int32Array(length);
      DataStream2.memcpy(arr.buffer, 0, this.buffer, this.byteOffset + this.position, length * arr.BYTES_PER_ELEMENT);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += arr.byteLength;
      return arr;
    }
    /**
    * Reads an Int16Array of desired length and endianness from the DataStream.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return The read Int16Array.
    */
    readInt16Array(length, endianness) {
      length = length === void 0 ? this.byteLength - this.position / 2 : length;
      const arr = new Int16Array(length);
      DataStream2.memcpy(arr.buffer, 0, this.buffer, this.byteOffset + this.position, length * arr.BYTES_PER_ELEMENT);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += arr.byteLength;
      return arr;
    }
    /**
    * Reads an Int8Array of desired length from the DataStream.
    *
    * @param length Number of elements to map.
    * @param e Endianness of the data to read.
    * @return The read Int8Array.
    */
    readInt8Array(length) {
      length = length === void 0 ? this.byteLength - this.position : length;
      const arr = new Int8Array(length);
      DataStream2.memcpy(arr.buffer, 0, this.buffer, this.byteOffset + this.position, length * arr.BYTES_PER_ELEMENT);
      this.position += arr.byteLength;
      return arr;
    }
    /**
    * Reads a Uint32Array of desired length and endianness from the DataStream.
    *
    *  @param length Number of elements to map.
    *  @param endianness Endianness of the data to read.
    *  @return The read Uint32Array.
    */
    readUint32Array(length, endianness) {
      length = length === void 0 ? this.byteLength - this.position / 4 : length;
      const arr = new Uint32Array(length);
      DataStream2.memcpy(arr.buffer, 0, this.buffer, this.byteOffset + this.position, length * arr.BYTES_PER_ELEMENT);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += arr.byteLength;
      return arr;
    }
    /**
    * Reads a Uint16Array of desired length and endianness from the DataStream.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return The read Uint16Array.
    */
    readUint16Array(length, endianness) {
      length = length === void 0 ? this.byteLength - this.position / 2 : length;
      const arr = new Uint16Array(length);
      DataStream2.memcpy(arr.buffer, 0, this.buffer, this.byteOffset + this.position, length * arr.BYTES_PER_ELEMENT);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += arr.byteLength;
      return arr;
    }
    /**
    * Reads a Uint8Array of desired length from the DataStream.
    *
    * @param length Number of elements to map.
    * @param e Endianness of the data to read.
    * @return The read Uint8Array.
    */
    readUint8Array(length) {
      length = length === void 0 ? this.byteLength - this.position : length;
      const arr = new Uint8Array(length);
      DataStream2.memcpy(arr.buffer, 0, this.buffer, this.byteOffset + this.position, length * arr.BYTES_PER_ELEMENT);
      this.position += arr.byteLength;
      return arr;
    }
    /**
    * Reads a Float64Array of desired length and endianness from the DataStream.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return The read Float64Array.
    */
    readFloat64Array(length, endianness) {
      length = length === void 0 ? this.byteLength - this.position / 8 : length;
      const arr = new Float64Array(length);
      DataStream2.memcpy(arr.buffer, 0, this.buffer, this.byteOffset + this.position, length * arr.BYTES_PER_ELEMENT);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += arr.byteLength;
      return arr;
    }
    /**
    * Reads a Float32Array of desired length and endianness from the DataStream.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return The read Float32Array.
    */
    readFloat32Array(length, endianness) {
      length = length === void 0 ? this.byteLength - this.position / 4 : length;
      const arr = new Float32Array(length);
      DataStream2.memcpy(arr.buffer, 0, this.buffer, this.byteOffset + this.position, length * arr.BYTES_PER_ELEMENT);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += arr.byteLength;
      return arr;
    }
    /**
    * Reads a 32-bit int from the DataStream with the desired endianness.
    *
    * @param endianness Endianness of the number.
    * @return The read number.
    */
    readInt32(endianness) {
      const v = this._dataView.getInt32(this.position, (endianness ?? this.endianness) === 2);
      this.position += 4;
      return v;
    }
    /**
    * Reads a 16-bit int from the DataStream with the desired endianness.
    *
    * @param endianness Endianness of the number.
    * @return The read number.
    */
    readInt16(endianness) {
      const v = this._dataView.getInt16(this.position, (endianness ?? this.endianness) === 2);
      this.position += 2;
      return v;
    }
    /**
    * Reads an 8-bit int from the DataStream.
    *
    * @return The read number.
    */
    readInt8() {
      const v = this._dataView.getInt8(this.position);
      this.position += 1;
      return v;
    }
    /**
    * Reads a 32-bit unsigned int from the DataStream with the desired endianness.
    *
    * @param endianness Endianness of the number.
    * @return The read number.
    */
    readUint32(endianness) {
      const v = this._dataView.getUint32(this.position, (endianness ?? this.endianness) === 2);
      this.position += 4;
      return v;
    }
    /**
    * Reads a 16-bit unsigned int from the DataStream with the desired endianness.
    *
    * @param endianness Endianness of the number.
    * @return The read number.
    */
    readUint16(endianness) {
      const v = this._dataView.getUint16(this.position, (endianness ?? this.endianness) === 2);
      this.position += 2;
      return v;
    }
    /**
    * Reads an 8-bit unsigned int from the DataStream.
    *
    * @return The read number.
    */
    readUint8() {
      const v = this._dataView.getUint8(this.position);
      this.position += 1;
      return v;
    }
    /**
    * Reads a 32-bit float from the DataStream with the desired endianness.
    *
    * @param endianness Endianness of the number.
    * @return The read number.
    */
    readFloat32(endianness) {
      const value = this._dataView.getFloat32(this.position, (endianness ?? this.endianness) === 2);
      this.position += 4;
      return value;
    }
    /**
    * Reads a 64-bit float from the DataStream with the desired endianness.
    *
    * @param endianness Endianness of the number.
    * @return The read number.
    */
    readFloat64(endianness) {
      const value = this._dataView.getFloat64(this.position, (endianness ?? this.endianness) === 2);
      this.position += 8;
      return value;
    }
    /**
    * Copies byteLength bytes from the src buffer at srcOffset to the
    * dst buffer at dstOffset.
    *
    * @param dst Destination ArrayBuffer to write to.
    * @param dstOffset Offset to the destination ArrayBuffer.
    * @param src Source ArrayBuffer to read from.
    * @param srcOffset Offset to the source ArrayBuffer.
    * @param byteLength Number of bytes to copy.
    */
    static memcpy(dst, dstOffset, src, srcOffset, byteLength) {
      const dstU8 = new Uint8Array(dst, dstOffset, byteLength);
      const srcU8 = new Uint8Array(src, srcOffset, byteLength);
      dstU8.set(srcU8);
    }
    /**
    * Converts array to native endianness in-place.
    *
    * @param typedArray Typed array to convert.
    * @param endianness True if the data in the array is
    *                                      little-endian. Set false for big-endian.
    * @return The converted typed array.
    */
    static arrayToNative(typedArray, endianness) {
      if (endianness === DataStream2.ENDIANNESS) return typedArray;
      else return this.flipArrayEndianness(typedArray);
    }
    /**
    * Converts native endianness array to desired endianness in-place.
    *
    * @param typedArray Typed array to convert.
    * @param littleEndian True if the converted array should be
    *                               little-endian. Set false for big-endian.
    * @return The converted typed array.
    */
    static nativeToEndian(typedArray, littleEndian) {
      if (littleEndian && DataStream2.ENDIANNESS === 2) return typedArray;
      else return this.flipArrayEndianness(typedArray);
    }
    /**
    * Flips typed array endianness in-place.
    *
    * @param typedArray Typed array to flip.
    * @return The converted typed array.
    */
    static flipArrayEndianness(typedArray) {
      const u8 = new Uint8Array(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
      for (let i = 0; i < typedArray.byteLength; i += typedArray.BYTES_PER_ELEMENT) for (let j = i + typedArray.BYTES_PER_ELEMENT - 1, k = i; j > k; j--, k++) {
        const tmp = u8[k];
        u8[k] = u8[j];
        u8[j] = tmp;
      }
      return typedArray;
    }
    /**
    * Read a string of desired length and encoding from the DataStream.
    *
    * @param length The length of the string to read in bytes.
    * @param encoding The encoding of the string data in the DataStream.
    *                           Defaults to ASCII.
    * @return The read string.
    */
    readString(length, encoding) {
      if (encoding === void 0 || encoding === "ASCII") return fromCharCodeUint8(this.mapUint8Array(length === void 0 ? this.byteLength - this.position : length));
      else return new TextDecoder(encoding).decode(this.mapUint8Array(length));
    }
    /**
    * Read null-terminated string of desired length from the DataStream. Truncates
    * the returned string so that the null byte is not a part of it.
    *
    * @param length The length of the string to read.
    * @return The read string.
    */
    readCString(length) {
      let i = 0;
      const blen = this.byteLength - this.position;
      const u8 = new Uint8Array(this._buffer, this._byteOffset + this.position);
      const len = length !== void 0 ? Math.min(length, blen) : blen;
      for (; i < len && u8[i] !== 0; i++) ;
      const s = fromCharCodeUint8(this.mapUint8Array(i));
      if (length !== void 0) this.position += len - i;
      else if (i !== blen) this.position += 1;
      return s;
    }
    readInt64() {
      return this.readInt32() * MAX_SIZE + this.readUint32();
    }
    readUint64() {
      return this.readUint32() * MAX_SIZE + this.readUint32();
    }
    readUint24() {
      return (this.readUint8() << 16) + (this.readUint8() << 8) + this.readUint8();
    }
    /**
    * Saves the DataStream contents to the given filename.
    * Uses Chrome's anchor download property to initiate download.
    *
    * @param filename Filename to save as.
    * @return
    * @bundle DataStream-write.js
    */
    save(filename) {
      const blob = new Blob([this.buffer]);
      if (typeof window !== "undefined" && typeof document !== "undefined") if (window.URL && URL.createObjectURL) {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        document.body.appendChild(a);
        a.setAttribute("href", url);
        a.setAttribute("download", filename);
        a.setAttribute("target", "_self");
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else throw new Error("DataStream.save: Can't create object URL.");
      return blob;
    }
    /** @bundle DataStream-write.js */
    get dynamicSize() {
      return this._dynamicSize;
    }
    /** @bundle DataStream-write.js */
    set dynamicSize(v) {
      if (!v) this._trimAlloc();
      this._dynamicSize = v;
    }
    /**
    * Internal function to trim the DataStream buffer when required.
    * Used for stripping out the first bytes when not needed anymore.
    *
    * @return
    * @bundle DataStream-write.js
    */
    shift(offset) {
      const buf = new MP4BoxBuffer(this._byteLength - offset);
      const dst = new Uint8Array(buf);
      const src = new Uint8Array(this._buffer, offset, dst.length);
      dst.set(src);
      this.buffer = buf;
      this.position -= offset;
    }
    /**
    * Writes an Int32Array of specified endianness to the DataStream.
    *
    * @param array The array to write.
    * @param endianness Endianness of the data to write.
    * @bundle DataStream-write.js
    */
    writeInt32Array(array, endianness) {
      this._realloc(array.length * 4);
      if (array instanceof Int32Array && this.byteOffset + this.position % array.BYTES_PER_ELEMENT === 0) {
        DataStream2.memcpy(this._buffer, this.byteOffset + this.position, array.buffer, 0, array.byteLength);
        this.mapInt32Array(array.length, endianness);
      } else for (let i = 0; i < array.length; i++) this.writeInt32(array[i], endianness);
    }
    /**
    * Writes an Int16Array of specified endianness to the DataStream.
    *
    * @param array The array to write.
    * @param endianness Endianness of the data to write.
    * @bundle DataStream-write.js
    */
    writeInt16Array(array, endianness) {
      this._realloc(array.length * 2);
      if (array instanceof Int16Array && this.byteOffset + this.position % array.BYTES_PER_ELEMENT === 0) {
        DataStream2.memcpy(this._buffer, this.byteOffset + this.position, array.buffer, 0, array.byteLength);
        this.mapInt16Array(array.length, endianness);
      } else for (let i = 0; i < array.length; i++) this.writeInt16(array[i], endianness);
    }
    /**
    * Writes an Int8Array to the DataStream.
    *
    * @param array The array to write.
    * @bundle DataStream-write.js
    */
    writeInt8Array(array) {
      this._realloc(array.length * 1);
      if (array instanceof Int8Array && this.byteOffset + this.position % array.BYTES_PER_ELEMENT === 0) {
        DataStream2.memcpy(this._buffer, this.byteOffset + this.position, array.buffer, 0, array.byteLength);
        this.mapInt8Array(array.length);
      } else for (let i = 0; i < array.length; i++) this.writeInt8(array[i]);
    }
    /**
    * Writes a Uint32Array of specified endianness to the DataStream.
    *
    * @param array The array to write.
    * @param endianness Endianness of the data to write.
    * @bundle DataStream-write.js
    */
    writeUint32Array(array, endianness) {
      this._realloc(array.length * 4);
      if (array instanceof Uint32Array && this.byteOffset + this.position % array.BYTES_PER_ELEMENT === 0) {
        DataStream2.memcpy(this._buffer, this.byteOffset + this.position, array.buffer, 0, array.byteLength);
        this.mapUint32Array(array.length, endianness);
      } else for (let i = 0; i < array.length; i++) this.writeUint32(array[i], endianness);
    }
    /**
    * Writes a Uint16Array of specified endianness to the DataStream.
    *
    * @param array The array to write.
    * @param endianness Endianness of the data to write.
    * @bundle DataStream-write.js
    */
    writeUint16Array(array, endianness) {
      this._realloc(array.length * 2);
      if (array instanceof Uint16Array && this.byteOffset + this.position % array.BYTES_PER_ELEMENT === 0) {
        DataStream2.memcpy(this._buffer, this.byteOffset + this.position, array.buffer, 0, array.byteLength);
        this.mapUint16Array(array.length, endianness);
      } else for (let i = 0; i < array.length; i++) this.writeUint16(array[i], endianness);
    }
    /**
    * Writes a Uint8Array to the DataStream.
    *
    * @param array The array to write.
    * @bundle DataStream-write.js
    */
    writeUint8Array(array) {
      this._realloc(array.length * 1);
      if (array instanceof Uint8Array && this.byteOffset + this.position % array.BYTES_PER_ELEMENT === 0) {
        DataStream2.memcpy(this._buffer, this.byteOffset + this.position, array.buffer, 0, array.byteLength);
        this.mapUint8Array(array.length);
      } else for (let i = 0; i < array.length; i++) this.writeUint8(array[i]);
    }
    /**
    * Writes a Float64Array of specified endianness to the DataStream.
    *
    * @param array The array to write.
    * @param endianness Endianness of the data to write.
    * @bundle DataStream-write.js
    */
    writeFloat64Array(array, endianness) {
      this._realloc(array.length * 8);
      if (array instanceof Float64Array && this.byteOffset + this.position % array.BYTES_PER_ELEMENT === 0) {
        DataStream2.memcpy(this._buffer, this.byteOffset + this.position, array.buffer, 0, array.byteLength);
        this.mapFloat64Array(array.length, endianness);
      } else for (let i = 0; i < array.length; i++) this.writeFloat64(array[i], endianness);
    }
    /**
    * Writes a Float32Array of specified endianness to the DataStream.
    *
    * @param array The array to write.
    * @param endianness Endianness of the data to write.
    * @bundle DataStream-write.js
    */
    writeFloat32Array(array, endianness) {
      this._realloc(array.length * 4);
      if (array instanceof Float32Array && this.byteOffset + this.position % array.BYTES_PER_ELEMENT === 0) {
        DataStream2.memcpy(this._buffer, this.byteOffset + this.position, array.buffer, 0, array.byteLength);
        this.mapFloat32Array(array.length, endianness);
      } else for (let i = 0; i < array.length; i++) this.writeFloat32(array[i], endianness);
    }
    /**
    * Writes a 64-bit int to the DataStream with the desired endianness.
    *
    * @param value Number to write.
    * @param endianness Endianness of the number.
    * @bundle DataStream-write.js
    */
    writeInt64(value, endianness) {
      this._realloc(8);
      this._dataView.setBigInt64(this.position, BigInt(value), (endianness ?? this.endianness) === 2);
      this.position += 8;
    }
    /**
    * Writes a 32-bit int to the DataStream with the desired endianness.
    *
    * @param value Number to write.
    * @param endianness Endianness of the number.
    * @bundle DataStream-write.js
    */
    writeInt32(value, endianness) {
      this._realloc(4);
      this._dataView.setInt32(this.position, value, (endianness ?? this.endianness) === 2);
      this.position += 4;
    }
    /**
    * Writes a 16-bit int to the DataStream with the desired endianness.
    *
    * @param value Number to write.
    * @param endianness Endianness of the number.
    * @bundle DataStream-write.js
    */
    writeInt16(value, endianness) {
      this._realloc(2);
      this._dataView.setInt16(this.position, value, (endianness ?? this.endianness) === 2);
      this.position += 2;
    }
    /**
    * Writes an 8-bit int to the DataStream.
    *
    * @param value Number to write.
    * @bundle DataStream-write.js
    */
    writeInt8(value) {
      this._realloc(1);
      this._dataView.setInt8(this.position, value);
      this.position += 1;
    }
    /**
    * Writes a 32-bit unsigned int to the DataStream with the desired endianness.
    *
    * @param value Number to write.
    * @param endianness Endianness of the number.
    * @bundle DataStream-write.js
    */
    writeUint32(value, endianness) {
      this._realloc(4);
      this._dataView.setUint32(this.position, value, (endianness ?? this.endianness) === 2);
      this.position += 4;
    }
    /**
    * Writes a 16-bit unsigned int to the DataStream with the desired endianness.
    *
    * @param value Number to write.
    * @param endianness Endianness of the number.
    * @bundle DataStream-write.js
    */
    writeUint16(value, endianness) {
      this._realloc(2);
      this._dataView.setUint16(this.position, value, (endianness ?? this.endianness) === 2);
      this.position += 2;
    }
    /**
    * Writes an 8-bit unsigned  int to the DataStream.
    *
    * @param value Number to write.
    * @bundle DataStream-write.js
    */
    writeUint8(value) {
      this._realloc(1);
      this._dataView.setUint8(this.position, value);
      this.position += 1;
    }
    /**
    * Writes a 32-bit float to the DataStream with the desired endianness.
    *
    * @param value Number to write.
    * @param endianness Endianness of the number.
    * @bundle DataStream-write.js
    */
    writeFloat32(value, endianness) {
      this._realloc(4);
      this._dataView.setFloat32(this.position, value, (endianness ?? this.endianness) === 2);
      this.position += 4;
    }
    /**
    * Writes a 64-bit float to the DataStream with the desired endianness.
    *
    * @param value Number to write.
    * @param endianness Endianness of the number.
    * @bundle DataStream-write.js
    */
    writeFloat64(value, endianness) {
      this._realloc(8);
      this._dataView.setFloat64(this.position, value, (endianness ?? this.endianness) === 2);
      this.position += 8;
    }
    /**
    * Write a UCS-2 string of desired endianness to the DataStream. The
    * lengthOverride argument lets you define the number of characters to write.
    * If the string is shorter than lengthOverride, the extra space is padded with
    * zeroes.
    *
    * @param value The string to write.
    * @param endianness The endianness to use for the written string data.
    * @param lengthOverride The number of characters to write.
    * @bundle DataStream-write.js
    */
    writeUCS2String(value, endianness, lengthOverride) {
      if (lengthOverride === void 0) lengthOverride = value.length;
      let i;
      for (i = 0; i < value.length && i < lengthOverride; i++) this.writeUint16(value.charCodeAt(i), endianness);
      for (; i < lengthOverride; i++) this.writeUint16(0);
    }
    /**
    * Writes a string of desired length and encoding to the DataStream.
    *
    * @param value The string to write.
    * @param encoding The encoding for the written string data.
    *                           Defaults to ASCII.
    * @param length The number of characters to write.
    * @bundle DataStream-write.js
    */
    writeString(value, encoding, length) {
      let i = 0;
      if (encoding === void 0 || encoding === "ASCII") if (length !== void 0) {
        const len = Math.min(value.length, length);
        for (i = 0; i < len; i++) this.writeUint8(value.charCodeAt(i));
        for (; i < length; i++) this.writeUint8(0);
      } else for (i = 0; i < value.length; i++) this.writeUint8(value.charCodeAt(i));
      else this.writeUint8Array(new TextEncoder(encoding).encode(value.substring(0, length)));
    }
    /**
    * Writes a null-terminated string to DataStream and zero-pads it to length
    * bytes. If length is not given, writes the string followed by a zero.
    * If string is longer than length, the written part of the string does not have
    * a trailing zero.
    *
    * @param value The string to write.
    * @param length The number of characters to write.
    * @bundle DataStream-write.js
    */
    writeCString(value, length) {
      let i = 0;
      if (length !== void 0) {
        const len = Math.min(value.length, length);
        for (i = 0; i < len; i++) this.writeUint8(value.charCodeAt(i));
        for (; i < length; i++) this.writeUint8(0);
      } else {
        for (i = 0; i < value.length; i++) this.writeUint8(value.charCodeAt(i));
        this.writeUint8(0);
      }
    }
    /**
    * Writes a struct to the DataStream. Takes a structDefinition that gives the
    * types and a struct object that gives the values. Refer to readStruct for the
    * structure of structDefinition.
    *
    * @param structDefinition Type definition of the struct.
    * @param struct The struct data object.
    * @bundle DataStream-write.js
    */
    writeStruct(structDefinition, struct) {
      for (let i = 0; i < structDefinition.length; i++) {
        const [structName, structType] = structDefinition[i];
        const structValue = struct[structName];
        this.writeType(structType, structValue, struct);
      }
    }
    /**
    * Writes object v of type t to the DataStream.
    *
    * @param type Type of data to write.
    * @param value Value of data to write.
    * @param struct Struct to pass to write callback functions.
    * @bundle DataStream-write.js
    */
    writeType(type, value, struct) {
      if (typeof type === "function") return type(this, value);
      else if (typeof type === "object" && !(type instanceof Array)) return type.set(this, value, struct);
      let lengthOverride;
      let charset = "ASCII";
      const pos = this.position;
      let parsedType = type;
      if (typeof type === "string" && /:/.test(type)) {
        const tp = type.split(":");
        parsedType = tp[0];
        lengthOverride = parseInt(tp[1]);
      }
      if (typeof parsedType === "string" && /,/.test(parsedType)) {
        const tp = parsedType.split(",");
        parsedType = tp[0];
        charset = tp[1];
      }
      switch (parsedType) {
        case "uint8":
          this.writeUint8(value);
          break;
        case "int8":
          this.writeInt8(value);
          break;
        case "uint16":
          this.writeUint16(value, this.endianness);
          break;
        case "int16":
          this.writeInt16(value, this.endianness);
          break;
        case "uint32":
          this.writeUint32(value, this.endianness);
          break;
        case "int32":
          this.writeInt32(value, this.endianness);
          break;
        case "float32":
          this.writeFloat32(value, this.endianness);
          break;
        case "float64":
          this.writeFloat64(value, this.endianness);
          break;
        case "uint16be":
          this.writeUint16(value, 1);
          break;
        case "int16be":
          this.writeInt16(value, 1);
          break;
        case "uint32be":
          this.writeUint32(value, 1);
          break;
        case "int32be":
          this.writeInt32(value, 1);
          break;
        case "float32be":
          this.writeFloat32(value, 1);
          break;
        case "float64be":
          this.writeFloat64(value, 1);
          break;
        case "uint16le":
          this.writeUint16(value, 2);
          break;
        case "int16le":
          this.writeInt16(value, 2);
          break;
        case "uint32le":
          this.writeUint32(value, 2);
          break;
        case "int32le":
          this.writeInt32(value, 2);
          break;
        case "float32le":
          this.writeFloat32(value, 2);
          break;
        case "float64le":
          this.writeFloat64(value, 2);
          break;
        case "cstring":
          this.writeCString(value, lengthOverride);
          break;
        case "string":
          this.writeString(value, charset, lengthOverride);
          break;
        case "u16string":
          this.writeUCS2String(value, this.endianness, lengthOverride);
          break;
        case "u16stringle":
          this.writeUCS2String(value, 2, lengthOverride);
          break;
        case "u16stringbe":
          this.writeUCS2String(value, 1, lengthOverride);
          break;
        default:
          if (this.#isTupleType(parsedType)) {
            const [, ta] = parsedType;
            for (let i = 0; i < value.length; i++) this.writeType(ta, value[i]);
            break;
          } else {
            this.writeStruct(parsedType, value);
            break;
          }
      }
      if (lengthOverride) {
        this.position = pos;
        this._realloc(lengthOverride);
        this.position = pos + lengthOverride;
      }
    }
    /** @bundle DataStream-write.js */
    writeUint64(value) {
      const h = Math.floor(value / MAX_SIZE);
      this.writeUint32(h);
      this.writeUint32(value & 4294967295);
    }
    /** @bundle DataStream-write.js */
    writeUint24(value) {
      this.writeUint8((value & 16711680) >> 16);
      this.writeUint8((value & 65280) >> 8);
      this.writeUint8(value & 255);
    }
    /** @bundle DataStream-write.js */
    adjustUint32(position, value) {
      const pos = this.position;
      this.seek(position);
      this.writeUint32(value);
      this.seek(pos);
    }
    /**
    * Reads a struct of data from the DataStream. The struct is defined as
    * an array of [name, type]-pairs. See the example below:
    *
    * ```ts
    * ds.readStruct([
    *   ['headerTag', 'uint32'], // Uint32 in DataStream endianness.
    *   ['headerTag2', 'uint32be'], // Big-endian Uint32.
    *   ['headerTag3', 'uint32le'], // Little-endian Uint32.
    *   ['array', ['[]', 'uint32', 16]], // Uint32Array of length 16.
    *   ['array2', ['[]', 'uint32', 'array2Length']] // Uint32Array of length array2Length
    * ]);
    * ```
    *
    * The possible values for the type are as follows:
    *
    * ## Number types
    *
    * Unsuffixed number types use DataStream endianness.
    * To explicitly specify endianness, suffix the type with
    * 'le' for little-endian or 'be' for big-endian,
    * e.g. 'int32be' for big-endian int32.
    *
    * - `uint8` -- 8-bit unsigned int
    * - `uint16` -- 16-bit unsigned int
    * - `uint32` -- 32-bit unsigned int
    * - `int8` -- 8-bit int
    * - `int16` -- 16-bit int
    * - `int32` -- 32-bit int
    * - `float32` -- 32-bit float
    * - `float64` -- 64-bit float
    *
    * ## String types
    *
    * - `cstring` -- ASCII string terminated by a zero byte.
    * - `string:N` -- ASCII string of length N.
    * - `string,CHARSET:N` -- String of byteLength N encoded with given CHARSET.
    * - `u16string:N` -- UCS-2 string of length N in DataStream endianness.
    * - `u16stringle:N` -- UCS-2 string of length N in little-endian.
    * - `u16stringbe:N` -- UCS-2 string of length N in big-endian.
    *
    * ## Complex types
    *
    * ### Struct
    * ```ts
    * [[name, type], [name_2, type_2], ..., [name_N, type_N]]
    * ```
    *
    * ### Callback function to read and return data
    * ```ts
    * function(dataStream, struct) {}
    * ```
    *
    * ###  Getter/setter functions
    * to read and return data, handy for using the same struct definition
    * for reading and writing structs.
    * ```ts
    * {
    *    get: function(dataStream, struct) {},
    *    set: function(dataStream, struct) {}
    * }
    * ```
    *
    * ### Array
    * Array of given type and length. The length can be either
    * - a number
    * - a string that references a previously-read field
    * - `*`
    * - a callback: `function(struct, dataStream, type){}`
    *
    * If length is `*`, reads in as many elements as it can.
    * ```ts
    * ['[]', type, length]
    * ```
    *
    * @param structDefinition Struct definition object.
    * @return The read struct. Null if failed to read struct.
    * @bundle DataStream-read-struct.js
    */
    readStruct(structDefinition) {
      const struct = {};
      const p = this.position;
      for (let i = 0; i < structDefinition.length; i += 1) {
        const t = structDefinition[i][1];
        const v = this.readType(t, struct);
        if (!v) {
          if (this.failurePosition === 0) this.failurePosition = this.position;
          this.position = p;
          return;
        }
        struct[structDefinition[i][0]] = v;
      }
      return struct;
    }
    /**
    * Read UCS-2 string of desired length and endianness from the DataStream.
    *
    * @param length The length of the string to read.
    * @param endianness The endianness of the string data in the DataStream.
    * @return The read string.
    * @bundle DataStream-read-struct.js
    */
    readUCS2String(length, endianness) {
      return String.fromCharCode.apply(void 0, this.readUint16Array(length, endianness));
    }
    /**
    * Reads an object of type t from the DataStream, passing struct as the thus-far
    * read struct to possible callbacks that refer to it. Used by readStruct for
    * reading in the values, so the type is one of the readStruct types.
    *
    * @param type Type of the object to read.
    * @param struct Struct to refer to when resolving length references
    *                         and for calling callbacks.
    * @return  Returns the object on successful read, null on unsuccessful.
    * @bundle DataStream-read-struct.js
    */
    readType(type, struct) {
      if (typeof type === "function") return type(this, struct);
      if (typeof type === "object" && !(type instanceof Array)) return type.get(this, struct);
      if (type instanceof Array && type.length !== 3) return this.readStruct(type);
      let value;
      let lengthOverride;
      let charset = "ASCII";
      const pos = this.position;
      let parsedType = type;
      if (typeof parsedType === "string" && /:/.test(parsedType)) {
        const tp = parsedType.split(":");
        parsedType = tp[0];
        lengthOverride = parseInt(tp[1]);
      }
      if (typeof parsedType === "string" && /,/.test(parsedType)) {
        const tp = parsedType.split(",");
        parsedType = tp[0];
        charset = tp[1];
      }
      switch (parsedType) {
        case "uint8":
          value = this.readUint8();
          break;
        case "int8":
          value = this.readInt8();
          break;
        case "uint16":
          value = this.readUint16(this.endianness);
          break;
        case "int16":
          value = this.readInt16(this.endianness);
          break;
        case "uint32":
          value = this.readUint32(this.endianness);
          break;
        case "int32":
          value = this.readInt32(this.endianness);
          break;
        case "float32":
          value = this.readFloat32(this.endianness);
          break;
        case "float64":
          value = this.readFloat64(this.endianness);
          break;
        case "uint16be":
          value = this.readUint16(1);
          break;
        case "int16be":
          value = this.readInt16(1);
          break;
        case "uint32be":
          value = this.readUint32(1);
          break;
        case "int32be":
          value = this.readInt32(1);
          break;
        case "float32be":
          value = this.readFloat32(1);
          break;
        case "float64be":
          value = this.readFloat64(1);
          break;
        case "uint16le":
          value = this.readUint16(2);
          break;
        case "int16le":
          value = this.readInt16(2);
          break;
        case "uint32le":
          value = this.readUint32(2);
          break;
        case "int32le":
          value = this.readInt32(2);
          break;
        case "float32le":
          value = this.readFloat32(2);
          break;
        case "float64le":
          value = this.readFloat64(2);
          break;
        case "cstring":
          value = this.readCString(lengthOverride);
          break;
        case "string":
          value = this.readString(lengthOverride, charset);
          break;
        case "u16string":
          value = this.readUCS2String(lengthOverride, this.endianness);
          break;
        case "u16stringle":
          value = this.readUCS2String(lengthOverride, 2);
          break;
        case "u16stringbe":
          value = this.readUCS2String(lengthOverride, 1);
          break;
        default:
          if (this.#isTupleType(parsedType)) {
            const [, ta, len] = parsedType;
            const length = typeof len === "function" ? len(struct, this, parsedType) : typeof len === "string" && struct[len] !== void 0 ? parseInt(struct[len]) : typeof len === "number" ? len : len === "*" ? void 0 : parseInt(len);
            if (typeof ta === "string") {
              const tap = ta.replace(/(le|be)$/, "");
              let endianness;
              if (/le$/.test(ta)) endianness = 2;
              else if (/be$/.test(ta)) endianness = 1;
              switch (tap) {
                case "uint8":
                  value = this.readUint8Array(length);
                  break;
                case "uint16":
                  value = this.readUint16Array(length, endianness);
                  break;
                case "uint32":
                  value = this.readUint32Array(length, endianness);
                  break;
                case "int8":
                  value = this.readInt8Array(length);
                  break;
                case "int16":
                  value = this.readInt16Array(length, endianness);
                  break;
                case "int32":
                  value = this.readInt32Array(length, endianness);
                  break;
                case "float32":
                  value = this.readFloat32Array(length, endianness);
                  break;
                case "float64":
                  value = this.readFloat64Array(length, endianness);
                  break;
                case "cstring":
                case "utf16string":
                case "string":
                  if (!length) {
                    value = [];
                    while (!this.isEof()) {
                      const u = this.readType(ta, struct);
                      if (!u) break;
                      value.push(u);
                    }
                  } else {
                    value = new Array(length);
                    for (let i = 0; i < length; i++) value[i] = this.readType(ta, struct);
                  }
                  break;
              }
            } else if (!length) {
              value = [];
              while (true) {
                const pos2 = this.position;
                try {
                  const type2 = this.readType(ta, struct);
                  if (!type2) {
                    this.position = pos2;
                    break;
                  }
                  value.push(type2);
                } catch {
                  this.position = pos2;
                  break;
                }
              }
            } else {
              value = new Array(length);
              for (let i = 0; i < length; i++) {
                const type2 = this.readType(ta, struct);
                if (!type2) return;
                value[i] = type2;
              }
            }
            break;
          }
      }
      if (lengthOverride) this.position = pos + lengthOverride;
      return value;
    }
    /**
    * Maps an Int32Array into the DataStream buffer, swizzling it to native
    * endianness in-place. The current offset from the start of the buffer needs to
    * be a multiple of element size, just like with typed array views.
    *
    * Nice for quickly reading in data. Warning: potentially modifies the buffer
    * contents.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return Int32Array to the DataStream backing buffer.
    * @bundle DataStream-map.js
    */
    mapInt32Array(length, endianness) {
      this._realloc(length * 4);
      const arr = new Int32Array(this._buffer, this.byteOffset + this.position, length);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += length * 4;
      return arr;
    }
    /**
    * Maps an Int16Array into the DataStream buffer, swizzling it to native
    * endianness in-place. The current offset from the start of the buffer needs to
    * be a multiple of element size, just like with typed array views.
    *
    * Nice for quickly reading in data. Warning: potentially modifies the buffer
    * contents.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return Int16Array to the DataStream backing buffer.
    * @bundle DataStream-map.js
    */
    mapInt16Array(length, endianness) {
      this._realloc(length * 2);
      const arr = new Int16Array(this._buffer, this.byteOffset + this.position, length);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += length * 2;
      return arr;
    }
    /**
    * Maps an Int8Array into the DataStream buffer.
    *
    * Nice for quickly reading in data.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return Int8Array to the DataStream backing buffer.
    * @bundle DataStream-map.js
    */
    mapInt8Array(length, _endianness) {
      this._realloc(length * 1);
      const arr = new Int8Array(this._buffer, this.byteOffset + this.position, length);
      this.position += length * 1;
      return arr;
    }
    /**
    * Maps a Uint32Array into the DataStream buffer, swizzling it to native
    * endianness in-place. The current offset from the start of the buffer needs to
    * be a multiple of element size, just like with typed array views.
    *
    * Nice for quickly reading in data. Warning: potentially modifies the buffer
    * contents.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return Uint32Array to the DataStream backing buffer.
    * @bundle DataStream-map.js
    */
    mapUint32Array(length, endianness) {
      this._realloc(length * 4);
      const arr = new Uint32Array(this._buffer, this.byteOffset + this.position, length);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += length * 4;
      return arr;
    }
    /**
    * Maps a Uint16Array into the DataStream buffer, swizzling it to native
    * endianness in-place. The current offset from the start of the buffer needs to
    * be a multiple of element size, just like with typed array views.
    *
    * Nice for quickly reading in data. Warning: potentially modifies the buffer
    * contents.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return Uint16Array to the DataStream backing buffer.
    * @bundle DataStream-map.js
    */
    mapUint16Array(length, endianness) {
      this._realloc(length * 2);
      const arr = new Uint16Array(this._buffer, this.byteOffset + this.position, length);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += length * 2;
      return arr;
    }
    /**
    * Maps a Float64Array into the DataStream buffer, swizzling it to native
    * endianness in-place. The current offset from the start of the buffer needs to
    * be a multiple of element size, just like with typed array views.
    *
    * Nice for quickly reading in data. Warning: potentially modifies the buffer
    * contents.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return Float64Array to the DataStream backing buffer.
    * @bundle DataStream-map.js
    */
    mapFloat64Array(length, endianness) {
      this._realloc(length * 8);
      const arr = new Float64Array(this._buffer, this.byteOffset + this.position, length);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += length * 8;
      return arr;
    }
    /**
    * Maps a Float32Array into the DataStream buffer, swizzling it to native
    * endianness in-place. The current offset from the start of the buffer needs to
    * be a multiple of element size, just like with typed array views.
    *
    * Nice for quickly reading in data. Warning: potentially modifies the buffer
    * contents.
    *
    * @param length Number of elements to map.
    * @param endianness Endianness of the data to read.
    * @return Float32Array to the DataStream backing buffer.
    * @bundle DataStream-map.js
    */
    mapFloat32Array(length, endianness) {
      this._realloc(length * 4);
      const arr = new Float32Array(this._buffer, this.byteOffset + this.position, length);
      DataStream2.arrayToNative(arr, endianness ?? this.endianness);
      this.position += length * 4;
      return arr;
    }
  };
  function fromCharCodeUint8(uint8arr) {
    const arr = [];
    for (let i = 0; i < uint8arr.length; i++) arr[i] = uint8arr[i];
    return String.fromCharCode.apply(void 0, arr);
  }
  var start = /* @__PURE__ */ new Date();
  var LOG_LEVEL_ERROR = 4;
  var LOG_LEVEL_WARNING = 3;
  var LOG_LEVEL_INFO = 2;
  var LOG_LEVEL_DEBUG = 1;
  var log_level = LOG_LEVEL_ERROR;
  var Log = {
    setLogLevel(level) {
      if (level === this.debug) log_level = LOG_LEVEL_DEBUG;
      else if (level === this.info) log_level = LOG_LEVEL_INFO;
      else if (level === this.warn) log_level = LOG_LEVEL_WARNING;
      else if (level === this.error) log_level = LOG_LEVEL_ERROR;
      else log_level = LOG_LEVEL_ERROR;
    },
    debug(module, msg) {
      if (console.debug === void 0) console.debug = console.log;
      if (LOG_LEVEL_DEBUG >= log_level) console.debug("[" + Log.getDurationString((/* @__PURE__ */ new Date()).getTime() - start.getTime(), 1e3) + "]", "[" + module + "]", msg);
    },
    log(module, _msg) {
      this.debug(module.msg);
    },
    info(module, msg) {
      if (LOG_LEVEL_INFO >= log_level) console.info("[" + Log.getDurationString((/* @__PURE__ */ new Date()).getTime() - start.getTime(), 1e3) + "]", "[" + module + "]", msg);
    },
    warn(module, msg) {
      if (LOG_LEVEL_WARNING >= log_level) console.warn("[" + Log.getDurationString((/* @__PURE__ */ new Date()).getTime() - start.getTime(), 1e3) + "]", "[" + module + "]", msg);
    },
    error(module, msg, isofile) {
      if (isofile?.onError) isofile.onError(module, msg);
      else if (LOG_LEVEL_ERROR >= log_level) console.error("[" + Log.getDurationString((/* @__PURE__ */ new Date()).getTime() - start.getTime(), 1e3) + "]", "[" + module + "]", msg);
    },
    getDurationString(duration, _timescale) {
      let neg;
      function pad(number, length) {
        const a = ("" + number).split(".");
        while (a[0].length < length) a[0] = "0" + a[0];
        return a.join(".");
      }
      if (duration < 0) {
        neg = true;
        duration = -duration;
      } else neg = false;
      let duration_sec = duration / (_timescale || 1);
      const hours = Math.floor(duration_sec / 3600);
      duration_sec -= hours * 3600;
      const minutes = Math.floor(duration_sec / 60);
      duration_sec -= minutes * 60;
      let msec = duration_sec * 1e3;
      duration_sec = Math.floor(duration_sec);
      msec -= duration_sec * 1e3;
      msec = Math.floor(msec);
      return (neg ? "-" : "") + hours + ":" + pad(minutes, 2) + ":" + pad(duration_sec, 2) + "." + pad(msec, 3);
    },
    printRanges(ranges) {
      const length = ranges.length;
      if (length > 0) {
        let str = "";
        for (let i = 0; i < length; i++) {
          if (i > 0) str += ",";
          str += "[" + Log.getDurationString(ranges.start(i)) + "," + Log.getDurationString(ranges.end(i)) + "]";
        }
        return str;
      } else return "(empty)";
    }
  };
  function concatBuffers(buffer1, buffer2) {
    Log.debug("ArrayBuffer", "Trying to create a new buffer of size: " + (buffer1.byteLength + buffer2.byteLength));
    const tmp = new Uint8Array(buffer1.byteLength + buffer2.byteLength);
    tmp.set(new Uint8Array(buffer1), 0);
    tmp.set(new Uint8Array(buffer2), buffer1.byteLength);
    return tmp.buffer;
  }
  var MultiBufferStream = class extends DataStream {
    constructor(buffer) {
      super(/* @__PURE__ */ new ArrayBuffer(), 0);
      this.buffers = [];
      this.bufferIndex = -1;
      if (buffer) {
        this.insertBuffer(buffer);
        this.bufferIndex = 0;
      }
    }
    /***********************************************************************************
    *                     Methods for the managnement of the buffers                  *
    *                     (insertion, removal, concatenation, ...)                    *
    ***********************************************************************************/
    initialized() {
      if (this.bufferIndex > -1) return true;
      else if (this.buffers.length > 0) {
        const firstBuffer = this.buffers[0];
        if (firstBuffer.fileStart === 0) {
          this.buffer = firstBuffer;
          this.bufferIndex = 0;
          Log.debug("MultiBufferStream", "Stream ready for parsing");
          return true;
        } else {
          Log.warn("MultiBufferStream", "The first buffer should have a fileStart of 0");
          this.logBufferLevel();
          return false;
        }
      } else {
        Log.warn("MultiBufferStream", "No buffer to start parsing from");
        this.logBufferLevel();
        return false;
      }
    }
    /**
    * Reduces the size of a given buffer, but taking the part between offset and offset+newlength
    * @param  {ArrayBuffer} buffer
    * @param  {Number}      offset    the start of new buffer
    * @param  {Number}      newLength the length of the new buffer
    * @return {ArrayBuffer}           the new buffer
    */
    reduceBuffer(buffer, offset, newLength) {
      const smallB = new Uint8Array(newLength);
      smallB.set(new Uint8Array(buffer, offset, newLength));
      smallB.buffer.fileStart = buffer.fileStart + offset;
      smallB.buffer.usedBytes = 0;
      return smallB.buffer;
    }
    /**
    * Inserts the new buffer in the sorted list of buffers,
    *  making sure, it is not overlapping with existing ones (possibly reducing its size).
    *  if the new buffer overrides/replaces the 0-th buffer (for instance because it is bigger),
    *  updates the DataStream buffer for parsing
    */
    insertBuffer(ab) {
      let to_add = true;
      let i = 0;
      for (; i < this.buffers.length; i++) {
        const b = this.buffers[i];
        if (ab.fileStart <= b.fileStart) {
          if (ab.fileStart === b.fileStart) if (ab.byteLength > b.byteLength) {
            this.buffers.splice(i, 1);
            i--;
            continue;
          } else Log.warn("MultiBufferStream", "Buffer (fileStart: " + ab.fileStart + " - Length: " + ab.byteLength + ") already appended, ignoring");
          else {
            if (ab.fileStart + ab.byteLength <= b.fileStart) {
            } else ab = this.reduceBuffer(ab, 0, b.fileStart - ab.fileStart);
            Log.debug("MultiBufferStream", "Appending new buffer (fileStart: " + ab.fileStart + " - Length: " + ab.byteLength + ")");
            this.buffers.splice(i, 0, ab);
            if (i === 0) this.buffer = ab;
          }
          to_add = false;
          break;
        } else if (ab.fileStart < b.fileStart + b.byteLength) {
          const offset = b.fileStart + b.byteLength - ab.fileStart;
          const newLength = ab.byteLength - offset;
          if (newLength > 0) ab = this.reduceBuffer(ab, offset, newLength);
          else {
            to_add = false;
            break;
          }
        }
      }
      if (to_add) {
        Log.debug("MultiBufferStream", "Appending new buffer (fileStart: " + ab.fileStart + " - Length: " + ab.byteLength + ")");
        this.buffers.push(ab);
        if (i === 0) this.buffer = ab;
      }
    }
    /**
    * Displays the status of the buffers (number and used bytes)
    * @param  {Object} info callback method for display
    */
    logBufferLevel(info) {
      const ranges = [];
      let bufferedString = "";
      let range;
      let used = 0;
      let total = 0;
      for (let i = 0; i < this.buffers.length; i++) {
        const buffer = this.buffers[i];
        if (i === 0) {
          range = {
            start: buffer.fileStart,
            end: buffer.fileStart + buffer.byteLength
          };
          ranges.push(range);
          bufferedString += "[" + range.start + "-";
        } else if (range.end === buffer.fileStart) range.end = buffer.fileStart + buffer.byteLength;
        else {
          range = {
            start: buffer.fileStart,
            end: buffer.fileStart + buffer.byteLength
          };
          bufferedString += ranges[ranges.length - 1].end - 1 + "], [" + range.start + "-";
          ranges.push(range);
        }
        used += buffer.usedBytes;
        total += buffer.byteLength;
      }
      if (ranges.length > 0) bufferedString += range.end - 1 + "]";
      const log = info ? Log.info : Log.debug;
      if (this.buffers.length === 0) log("MultiBufferStream", "No more buffer in memory");
      else log("MultiBufferStream", "" + this.buffers.length + " stored buffer(s) (" + used + "/" + total + " bytes), continuous ranges: " + bufferedString);
    }
    cleanBuffers() {
      for (let i = 0; i < this.buffers.length; i++) {
        const buffer = this.buffers[i];
        if (buffer.usedBytes === buffer.byteLength) {
          Log.debug("MultiBufferStream", "Removing buffer #" + i);
          this.buffers.splice(i, 1);
          i--;
        }
      }
    }
    mergeNextBuffer() {
      if (this.bufferIndex + 1 < this.buffers.length) {
        const next_buffer = this.buffers[this.bufferIndex + 1];
        if (next_buffer.fileStart === this.buffer.fileStart + this.buffer.byteLength) {
          const oldLength = this.buffer.byteLength;
          const oldUsedBytes = this.buffer.usedBytes;
          const oldFileStart = this.buffer.fileStart;
          this.buffers[this.bufferIndex] = concatBuffers(this.buffer, next_buffer);
          this.buffer = this.buffers[this.bufferIndex];
          this.buffers.splice(this.bufferIndex + 1, 1);
          this.buffer.usedBytes = oldUsedBytes;
          this.buffer.fileStart = oldFileStart;
          Log.debug("ISOFile", "Concatenating buffer for box parsing (length: " + oldLength + "->" + this.buffer.byteLength + ")");
          return true;
        } else return false;
      } else return false;
    }
    /*************************************************************************
    *                        Seek-related functions                         *
    *************************************************************************/
    /**
    * Finds the buffer that holds the given file position
    * @param  {Boolean} fromStart    indicates if the search should start from the current buffer (false)
    *                                or from the first buffer (true)
    * @param  {Number}  filePosition position in the file to seek to
    * @param  {Boolean} markAsUsed   indicates if the bytes in between the current position and the seek position
    *                                should be marked as used for garbage collection
    * @return {Number}               the index of the buffer holding the seeked file position, -1 if not found.
    */
    findPosition(fromStart, filePosition, markAsUsed) {
      let index = -1;
      let i = fromStart === true ? 0 : this.bufferIndex;
      while (i < this.buffers.length) {
        const abuffer2 = this.buffers[i];
        if (abuffer2 && abuffer2.fileStart <= filePosition) {
          index = i;
          if (markAsUsed) {
            if (abuffer2.fileStart + abuffer2.byteLength <= filePosition) abuffer2.usedBytes = abuffer2.byteLength;
            else abuffer2.usedBytes = filePosition - abuffer2.fileStart;
            this.logBufferLevel();
          }
        } else break;
        i++;
      }
      if (index === -1) return -1;
      const abuffer = this.buffers[index];
      if (abuffer.fileStart + abuffer.byteLength >= filePosition) {
        Log.debug("MultiBufferStream", "Found position in existing buffer #" + index);
        return index;
      } else return -1;
    }
    /**
    * Finds the largest file position contained in a buffer or in the next buffers if they are contiguous (no gap)
    * starting from the given buffer index or from the current buffer if the index is not given
    *
    * @param  {Number} inputindex Index of the buffer to start from
    * @return {Number}            The largest file position found in the buffers
    */
    findEndContiguousBuf(inputindex) {
      const index = inputindex !== void 0 ? inputindex : this.bufferIndex;
      let currentBuf = this.buffers[index];
      if (this.buffers.length > index + 1) for (let i = index + 1; i < this.buffers.length; i++) {
        const nextBuf = this.buffers[i];
        if (nextBuf.fileStart === currentBuf.fileStart + currentBuf.byteLength) currentBuf = nextBuf;
        else break;
      }
      return currentBuf.fileStart + currentBuf.byteLength;
    }
    /**
    * Returns the largest file position contained in the buffers, larger than the given position
    * @param  {Number} pos the file position to start from
    * @return {Number}     the largest position in the current buffer or in the buffer and the next contiguous
    *                      buffer that holds the given position
    */
    getEndFilePositionAfter(pos) {
      const index = this.findPosition(true, pos, false);
      if (index !== -1) return this.findEndContiguousBuf(index);
      else return pos;
    }
    /*************************************************************************
    *                  Garbage collection related functions                 *
    *************************************************************************/
    /**
    * Marks a given number of bytes as used in the current buffer for garbage collection
    * @param {Number} nbBytes
    */
    addUsedBytes(nbBytes) {
      this.buffer.usedBytes += nbBytes;
      this.logBufferLevel();
    }
    /**
    * Marks the entire current buffer as used, ready for garbage collection
    */
    setAllUsedBytes() {
      this.buffer.usedBytes = this.buffer.byteLength;
      this.logBufferLevel();
    }
    /*************************************************************************
    *          Common API between MultiBufferStream and SimpleStream        *
    *************************************************************************/
    /**
    * Tries to seek to a given file position
    * if possible, repositions the parsing from there and returns true
    * if not possible, does not change anything and returns false
    * @param  {Number}  filePosition position in the file to seek to
    * @param  {Boolean} fromStart    indicates if the search should start from the current buffer (false)
    *                                or from the first buffer (true)
    * @param  {Boolean} markAsUsed   indicates if the bytes in between the current position and the seek position
    *                                should be marked as used for garbage collection
    * @return {Boolean}              true if the seek succeeded, false otherwise
    */
    seek(filePosition, fromStart, markAsUsed) {
      const index = this.findPosition(fromStart, filePosition, markAsUsed);
      if (index !== -1) {
        this.buffer = this.buffers[index];
        this.bufferIndex = index;
        this.position = filePosition - this.buffer.fileStart;
        Log.debug("MultiBufferStream", "Repositioning parser at buffer position: " + this.position);
        return true;
      } else {
        Log.debug("MultiBufferStream", "Position " + filePosition + " not found in buffered data");
        return false;
      }
    }
    /**
    * Returns the current position in the file
    * @return {Number} the position in the file
    */
    getPosition() {
      if (this.bufferIndex === -1 || this.buffers[this.bufferIndex] === void 0) return 0;
      return this.buffers[this.bufferIndex].fileStart + this.position;
    }
    /**
    * Returns the length of the current buffer
    * @return {Number} the length of the current buffer
    */
    getLength() {
      return this.byteLength;
    }
    getEndPosition() {
      if (this.bufferIndex === -1 || this.buffers[this.bufferIndex] === void 0) return 0;
      return this.buffers[this.bufferIndex].fileStart + this.byteLength;
    }
    getAbsoluteEndPosition() {
      if (this.buffers.length === 0) return 0;
      const lastBuffer = this.buffers[this.buffers.length - 1];
      return lastBuffer.fileStart + lastBuffer.byteLength;
    }
  };
  var Box = class {
    static {
      this.registryId = /* @__PURE__ */ Symbol.for("BoxIdentifier");
    }
    #type;
    get type() {
      return this.constructor.fourcc ?? this.#type;
    }
    set type(value) {
      this.#type = value;
    }
    constructor(size = 0) {
      this.size = size;
    }
    addBox(box) {
      if (!this.boxes) this.boxes = [];
      this.boxes.push(box);
      if (this[box.type + "s"]) this[box.type + "s"].push(box);
      else this[box.type] = box;
      return box;
    }
    set(prop, value) {
      this[prop] = value;
      return this;
    }
    addEntry(value, _prop) {
      const prop = _prop || "entries";
      if (!this[prop]) this[prop] = [];
      this[prop].push(value);
      return this;
    }
    /** @bundle box-write.js */
    writeHeader(stream, msg) {
      this.size += 8;
      if (this.size > MAX_UINT32 || this.original_size === 1) this.size += 8;
      if (this.type === "uuid") this.size += 16;
      Log.debug("BoxWriter", "Writing box " + this.type + " of size: " + this.size + " at position " + stream.getPosition() + (msg || ""));
      if (this.original_size === 0) stream.writeUint32(0);
      else if (this.size > MAX_UINT32 || this.original_size === 1) stream.writeUint32(1);
      else {
        this.sizePosition = stream.getPosition();
        stream.writeUint32(this.size);
      }
      stream.writeString(this.type, void 0, 4);
      if (this.type === "uuid") {
        const uuidBytes = /* @__PURE__ */ new Uint8Array(16);
        for (let i = 0; i < 16; i++) uuidBytes[i] = parseInt(this.uuid.substring(i * 2, i * 2 + 2), 16);
        stream.writeUint8Array(uuidBytes);
      }
      if (this.size > MAX_UINT32 || this.original_size === 1) {
        this.sizePosition = stream.getPosition();
        stream.writeUint64(this.size);
      }
    }
    /** @bundle box-write.js */
    write(stream) {
      if (this.type === "mdat") {
        const box = this;
        if (box.stream) {
          this.size = box.stream.getAbsoluteEndPosition();
          this.writeHeader(stream);
          for (const buffer of box.stream.buffers) {
            const u8 = new Uint8Array(buffer);
            stream.writeUint8Array(u8);
          }
        } else if (box.data) {
          this.size = box.data.length;
          this.writeHeader(stream);
          stream.writeUint8Array(box.data);
        }
      } else {
        this.size = this.data ? this.data.length : 0;
        this.writeHeader(stream);
        if (this.data) stream.writeUint8Array(this.data);
      }
    }
    /** @bundle box-print.js */
    printHeader(output) {
      this.size += 8;
      if (this.size > MAX_UINT32) this.size += 8;
      if (this.type === "uuid") this.size += 16;
      output.log(output.indent + "size:" + this.size);
      output.log(output.indent + "type:" + this.type);
    }
    /** @bundle box-print.js */
    print(output) {
      this.printHeader(output);
    }
    /** @bundle box-parse.js */
    parse(stream) {
      if (this.type !== "mdat") this.data = stream.readUint8Array(this.size - this.hdr_size);
      else if (this.size === 0) stream.seek(stream.getEndPosition());
      else stream.seek(this.start + this.size);
    }
    /** @bundle box-parse.js */
    parseDataAndRewind(stream) {
      this.data = stream.readUint8Array(this.size - this.hdr_size);
      stream.seek(this.start + this.hdr_size);
    }
    /** @bundle box-parse.js */
    parseLanguage(stream) {
      this.language = stream.readUint16();
      const chars = [];
      chars[0] = this.language >> 10 & 31;
      chars[1] = this.language >> 5 & 31;
      chars[2] = this.language & 31;
      this.languageString = String.fromCharCode(chars[0] + 96, chars[1] + 96, chars[2] + 96);
    }
    /** @bundle isofile-advanced-creation.js */
    computeSize(stream_) {
      const stream = stream_ || new MultiBufferStream();
      this.write(stream);
    }
    isEndOfBox(stream) {
      return stream.getPosition() === this.start + this.size;
    }
  };
  var FullBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.flags = 0;
      this.version = 0;
    }
    /** @bundle box-write.js */
    writeHeader(stream) {
      this.size += 4;
      super.writeHeader(stream, " v=" + this.version + " f=" + this.flags);
      stream.writeUint8(this.version);
      stream.writeUint24(this.flags);
    }
    /** @bundle box-print.js */
    printHeader(output) {
      this.size += 4;
      super.printHeader(output);
      output.log(output.indent + "version:" + this.version);
      output.log(output.indent + "flags:" + this.flags);
    }
    /** @bundle box-parse.js */
    parseDataAndRewind(stream) {
      this.parseFullHeader(stream);
      this.data = stream.readUint8Array(this.size - this.hdr_size);
      this.hdr_size -= 4;
      stream.seek(this.start + this.hdr_size);
    }
    /** @bundle box-parse.js */
    parseFullHeader(stream) {
      this.version = stream.readUint8();
      this.flags = stream.readUint24();
      this.hdr_size += 4;
    }
    /** @bundle box-parse.js */
    parse(stream) {
      this.parseFullHeader(stream);
      this.data = stream.readUint8Array(this.size - this.hdr_size);
    }
  };
  var SampleGroupEntry = class {
    static {
      this.registryId = /* @__PURE__ */ Symbol.for("SampleGroupEntryIdentifier");
    }
    constructor(grouping_type) {
      this.grouping_type = grouping_type;
    }
    /** @bundle writing/samplegroups/samplegroup.js */
    write(stream) {
      stream.writeUint8Array(this.data);
    }
    /** @bundle parsing/samplegroups/samplegroup.js */
    parse(stream) {
      Log.warn("BoxParser", `Unknown sample group type: '${this.grouping_type}'`);
      this.data = stream.readUint8Array(this.description_length);
    }
  };
  var TrackGroupTypeBox = class extends FullBox {
    /** @bundle parsing/TrackGroup.js */
    parse(stream) {
      this.parseFullHeader(stream);
      this.track_group_id = stream.readUint32();
    }
  };
  var SingleItemTypeReferenceBox = class extends Box {
    constructor(fourcc, size, box_name, hdr_size, start2) {
      super(size);
      this.box_name = box_name;
      this.hdr_size = hdr_size;
      this.start = start2;
      this.type = fourcc;
    }
    parse(stream) {
      this.from_item_ID = stream.readUint16();
      const count = stream.readUint16();
      this.references = [];
      for (let i = 0; i < count; i++) this.references[i] = { to_item_ID: stream.readUint16() };
    }
  };
  var SingleItemTypeReferenceBoxLarge = class extends Box {
    constructor(fourcc, size, box_name, hdr_size, start2) {
      super(size);
      this.box_name = box_name;
      this.hdr_size = hdr_size;
      this.start = start2;
      this.type = fourcc;
    }
    parse(stream) {
      this.from_item_ID = stream.readUint32();
      const count = stream.readUint16();
      this.references = [];
      for (let i = 0; i < count; i++) this.references[i] = { to_item_ID: stream.readUint32() };
    }
  };
  var TrackReferenceTypeBox = class extends Box {
    constructor(fourcc, size, hdr_size, start2) {
      super(size);
      this.hdr_size = hdr_size;
      this.start = start2;
      this.type = fourcc;
    }
    parse(stream) {
      this.track_ids = stream.readUint32Array((this.size - this.hdr_size) / 4);
    }
    /** @bundle box-write.js */
    write(stream) {
      this.size = this.track_ids.length * 4;
      this.writeHeader(stream);
      stream.writeUint32Array(this.track_ids);
    }
  };
  var DIFF_BOXES_PROP_NAMES = [
    "boxes",
    "entries",
    "references",
    "subsamples",
    "items",
    "item_infos",
    "extents",
    "associations",
    "subsegments",
    "ranges",
    "seekLists",
    "seekPoints",
    "esd",
    "levels"
  ];
  var DIFF_PRIMITIVE_ARRAY_PROP_NAMES = [
    "compatible_brands",
    "matrix",
    "opcolor",
    "sample_counts",
    "sample_deltas",
    "first_chunk",
    "samples_per_chunk",
    "sample_sizes",
    "chunk_offsets",
    "sample_offsets",
    "sample_description_index",
    "sample_duration"
  ];
  function boxEqualFields(box_a, box_b) {
    if (box_a && !box_b) return false;
    let prop;
    for (prop in box_a) if (DIFF_BOXES_PROP_NAMES.find((name) => name === prop)) continue;
    else if (box_a[prop] instanceof Box || box_b[prop] instanceof Box) continue;
    else if (typeof box_a[prop] === "undefined" || typeof box_b[prop] === "undefined") continue;
    else if (typeof box_a[prop] === "function" || typeof box_b[prop] === "function") continue;
    else if ("subBoxNames" in box_a && box_a.subBoxNames.indexOf(prop.slice(0, 4)) > -1 || "subBoxNames" in box_b && box_b.subBoxNames.indexOf(prop.slice(0, 4)) > -1) continue;
    else if (prop === "data" || prop === "start" || prop === "size" || prop === "creation_time" || prop === "modification_time") continue;
    else if (DIFF_PRIMITIVE_ARRAY_PROP_NAMES.find((name) => name === prop)) continue;
    else if (box_a[prop] !== box_b[prop]) return false;
    return true;
  }
  function boxEqual(box_a, box_b) {
    if (!boxEqualFields(box_a, box_b)) return false;
    for (let j = 0; j < DIFF_BOXES_PROP_NAMES.length; j++) {
      const name = DIFF_BOXES_PROP_NAMES[j];
      if (box_a[name] && box_b[name]) {
        if (!boxEqual(box_a[name], box_b[name])) return false;
      }
    }
    return true;
  }
  function getRegistryId(boxClass) {
    let current = boxClass;
    while (current) {
      if ("registryId" in current) return current["registryId"];
      current = Object.getPrototypeOf(current);
    }
  }
  var isSampleGroupEntry = (value) => {
    const symbol = /* @__PURE__ */ Symbol.for("SampleGroupEntryIdentifier");
    return getRegistryId(value) === symbol;
  };
  var isSampleEntry = (value) => {
    const symbol = /* @__PURE__ */ Symbol.for("SampleEntryIdentifier");
    return getRegistryId(value) === symbol;
  };
  var isBox = (value) => {
    const symbol = /* @__PURE__ */ Symbol.for("BoxIdentifier");
    return getRegistryId(value) === symbol;
  };
  var BoxRegistry = {
    uuid: {},
    sampleEntry: {},
    sampleGroupEntry: {},
    box: {}
  };
  function registerBoxes(registry) {
    const localRegistry = {
      uuid: {},
      sampleEntry: {},
      sampleGroupEntry: {},
      box: {}
    };
    for (const [key, value] of Object.entries(registry)) {
      if (isSampleGroupEntry(value)) {
        const groupingType = "grouping_type" in value ? value.grouping_type : void 0;
        if (!groupingType) throw new Error(`SampleGroupEntry class ${key} does not have a valid static grouping_type. Please ensure it is defined correctly.`);
        if (groupingType in localRegistry.sampleGroupEntry) throw new Error(`SampleGroupEntry class ${key} has a grouping_type that is already registered. Please ensure it is unique.`);
        localRegistry.sampleGroupEntry[groupingType] = value;
        continue;
      }
      if (isSampleEntry(value)) {
        const fourcc = "fourcc" in value ? value.fourcc : void 0;
        if (!fourcc) throw new Error(`SampleEntry class ${key} does not have a valid static fourcc. Please ensure it is defined correctly.`);
        if (fourcc in localRegistry.sampleEntry) throw new Error(`SampleEntry class ${key} has a fourcc that is already registered. Please ensure it is unique.`);
        localRegistry.sampleEntry[fourcc] = value;
        continue;
      }
      if (isBox(value)) {
        const fourcc = "fourcc" in value ? value.fourcc : void 0;
        const uuid = "uuid" in value ? value.uuid : void 0;
        if (fourcc === "uuid") {
          if (!uuid) throw new Error(`Box class ${key} has a fourcc of 'uuid' but does not have a valid uuid. Please ensure it is defined correctly.`);
          if (uuid in localRegistry.uuid) throw new Error(`Box class ${key} has a uuid that is already registered. Please ensure it is unique.`);
          localRegistry.uuid[uuid] = value;
          continue;
        }
        localRegistry.box[fourcc] = value;
        continue;
      }
      throw new Error(`Box class ${key} does not have a valid static fourcc, uuid, or grouping_type. Please ensure it is defined correctly.`);
    }
    BoxRegistry.uuid = { ...localRegistry.uuid };
    BoxRegistry.sampleEntry = { ...localRegistry.sampleEntry };
    BoxRegistry.sampleGroupEntry = { ...localRegistry.sampleGroupEntry };
    BoxRegistry.box = { ...localRegistry.box };
    return BoxRegistry;
  }
  var DescriptorRegistry = {};
  function registerDescriptors(registry) {
    Object.entries(registry).forEach(([key, value]) => DescriptorRegistry[key] = value);
    return DescriptorRegistry;
  }
  function parseUUID(stream) {
    return parseHex16(stream);
  }
  function parseHex16(stream) {
    let hex16 = "";
    for (let i = 0; i < 16; i++) {
      const hex = stream.readUint8().toString(16);
      hex16 += hex.length === 1 ? "0" + hex : hex;
    }
    return hex16;
  }
  function parseOneBox(stream, headerOnly, parentSize) {
    let box;
    let originalSize;
    const start2 = stream.getPosition();
    let hdr_size = 0;
    let uuid;
    if (stream.getEndPosition() - start2 < 8) {
      Log.debug("BoxParser", "Not enough data in stream to parse the type and size of the box");
      return { code: 0 };
    }
    if (parentSize && parentSize < 8) {
      Log.debug("BoxParser", "Not enough bytes left in the parent box to parse a new box");
      return { code: 0 };
    }
    let size = stream.readUint32();
    const type = stream.readString(4);
    if (type.length !== 4 || !/^[\x20-\x7E]{4}$/.test(type)) {
      Log.error("BoxParser", `Invalid box type: '${type}'`);
      return {
        code: -1,
        start: start2,
        type
      };
    }
    let box_type = type;
    Log.debug("BoxParser", "Found box of type '" + type + "' and size " + size + " at position " + start2);
    hdr_size = 8;
    if (type === "uuid") {
      if (stream.getEndPosition() - stream.getPosition() < 16 || parentSize - hdr_size < 16) {
        stream.seek(start2);
        Log.debug("BoxParser", "Not enough bytes left in the parent box to parse a UUID box");
        return { code: 0 };
      }
      uuid = parseUUID(stream);
      hdr_size += 16;
      box_type = uuid;
    }
    if (size === 1) {
      if (stream.getEndPosition() - stream.getPosition() < 8 || parentSize && parentSize - hdr_size < 8) {
        stream.seek(start2);
        Log.warn("BoxParser", 'Not enough data in stream to parse the extended size of the "' + type + '" box');
        return { code: 0 };
      }
      originalSize = size;
      size = stream.readUint64();
      hdr_size += 8;
    } else if (size === 0) if (parentSize) size = parentSize;
    else if (type !== "mdat") {
      Log.error("BoxParser", "Unlimited box size not supported for type: '" + type + "'");
      box = new Box(size);
      box.type = type;
      return {
        code: 1,
        box,
        size: box.size
      };
    } else size = stream.getEndPosition() - start2;
    if (size !== 0 && size < hdr_size) {
      Log.error("BoxParser", "Box of type " + type + " has an invalid size " + size + " (too small to be a box)");
      return {
        code: 0,
        type,
        size,
        hdr_size,
        start: start2
      };
    }
    if (size !== 0 && parentSize && size > parentSize) {
      Log.error("BoxParser", "Box of type '" + type + "' has a size " + size + " greater than its container size " + parentSize);
      return {
        code: 0,
        type,
        size,
        hdr_size,
        start: start2
      };
    }
    if (size !== 0 && start2 + size > stream.getEndPosition()) {
      stream.seek(start2);
      Log.info("BoxParser", "Not enough data in stream to parse the entire '" + type + "' box");
      return {
        code: 0,
        type,
        size,
        hdr_size,
        start: start2,
        original_size: originalSize
      };
    }
    if (headerOnly) return {
      code: 1,
      type,
      size,
      hdr_size,
      start: start2
    };
    else if (type in BoxRegistry.box) box = new BoxRegistry.box[type](size);
    else if (type !== "uuid") {
      Log.warn("BoxParser", `Unknown box type: '${type}'`);
      box = new Box(size);
      box.type = type;
      box.has_unparsed_data = true;
    } else if (uuid in BoxRegistry.uuid) box = new BoxRegistry.uuid[uuid](size);
    else {
      Log.warn("BoxParser", `Unknown UUID box type: '${uuid}'`);
      box = new Box(size);
      box.type = type;
      box.uuid = uuid;
      box.has_unparsed_data = true;
    }
    box.original_size = originalSize;
    box.hdr_size = hdr_size;
    box.start = start2;
    if (box.write === Box.prototype.write && box.type !== "mdat") {
      Log.info("BoxParser", "'" + box_type + "' box writing not yet implemented, keeping unparsed data in memory for later write");
      box.parseDataAndRewind(stream);
    }
    box.parse(stream);
    const diff = stream.getPosition() - (box.start + box.size);
    if (diff < 0) {
      Log.warn("BoxParser", "Parsing of box '" + box_type + "' did not read the entire indicated box data size (missing " + -diff + " bytes), seeking forward");
      stream.seek(box.start + box.size);
    } else if (diff > 0 && box.size !== 0) {
      Log.error("BoxParser", "Parsing of box '" + box_type + "' read " + diff + " more bytes than the indicated box data size, seeking backwards");
      stream.seek(box.start + box.size);
    }
    return {
      code: 1,
      box,
      size: box.size
    };
  }
  var ContainerBox = class extends Box {
    /** @bundle box-write.js */
    write(stream) {
      this.size = 0;
      this.writeHeader(stream);
      if (this.boxes) {
        for (let i = 0; i < this.boxes.length; i++) if (this.boxes[i]) {
          this.boxes[i].write(stream);
          this.size += this.boxes[i].size;
        }
      }
      Log.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size);
      stream.adjustUint32(this.sizePosition, this.size);
    }
    /** @bundle box-print.js */
    print(output) {
      this.printHeader(output);
      for (let i = 0; i < this.boxes.length; i++) if (this.boxes[i]) {
        const prev_indent = output.indent;
        output.indent += " ";
        this.boxes[i].print(output);
        output.indent = prev_indent;
      }
    }
    /** @bundle box-parse.js */
    parse(stream) {
      let ret;
      while (stream.getPosition() < this.start + this.size) {
        ret = parseOneBox(stream, false, this.size - (stream.getPosition() - this.start));
        if (ret.code === 1) {
          const box = ret.box;
          if (!this.boxes) this.boxes = [];
          this.boxes.push(box);
          if (this.subBoxNames && this.subBoxNames.indexOf(box.type) !== -1) {
            const fourcc = this.subBoxNames[this.subBoxNames.indexOf(box.type)] + "s";
            if (!this[fourcc]) this[fourcc] = [];
            this[fourcc].push(box);
          } else {
            const box_type = box.type !== "uuid" ? box.type : box.uuid;
            if (this[box_type]) Log.warn("ContainerBox", `Box of type ${box_type} already exists in container box ${this.type}.`);
            else this[box_type] = box;
          }
        } else return;
      }
    }
  };
  var SampleEntry = class extends ContainerBox {
    static {
      this.registryId = /* @__PURE__ */ Symbol.for("SampleEntryIdentifier");
    }
    constructor(size, hdr_size, start2) {
      super(size);
      this.hdr_size = hdr_size;
      this.start = start2;
    }
    /** @bundle box-codecs.js */
    isVideo() {
      return false;
    }
    /** @bundle box-codecs.js */
    isAudio() {
      return false;
    }
    /** @bundle box-codecs.js */
    isSubtitle() {
      return false;
    }
    /** @bundle box-codecs.js */
    isMetadata() {
      return false;
    }
    /** @bundle box-codecs.js */
    isHint() {
      return false;
    }
    /** @bundle box-codecs.js */
    getCodec() {
      return this.type.replace(".", "");
    }
    /** @bundle box-codecs.js */
    getWidth() {
      return "";
    }
    /** @bundle box-codecs.js */
    getHeight() {
      return "";
    }
    /** @bundle box-codecs.js */
    getChannelCount() {
      return "";
    }
    /** @bundle box-codecs.js */
    getSampleRate() {
      return "";
    }
    /** @bundle box-codecs.js */
    getSampleSize() {
      return "";
    }
    /** @bundle parsing/sampleentries/sampleentry.js */
    parseHeader(stream) {
      stream.readUint8Array(6);
      this.data_reference_index = stream.readUint16();
      this.hdr_size += 8;
    }
    /** @bundle parsing/sampleentries/sampleentry.js */
    parse(stream) {
      this.parseHeader(stream);
      this.data = stream.readUint8Array(this.size - this.hdr_size);
    }
    /** @bundle parsing/sampleentries/sampleentry.js */
    parseDataAndRewind(stream) {
      this.parseHeader(stream);
      this.data = stream.readUint8Array(this.size - this.hdr_size);
      this.hdr_size -= 8;
      stream.seek(this.start + this.hdr_size);
    }
    /** @bundle parsing/sampleentries/sampleentry.js */
    parseFooter(stream) {
      super.parse(stream);
    }
    /** @bundle writing/sampleentry.js */
    writeHeader(stream) {
      this.size = 8;
      super.writeHeader(stream);
      stream.writeUint8(0);
      stream.writeUint8(0);
      stream.writeUint8(0);
      stream.writeUint8(0);
      stream.writeUint8(0);
      stream.writeUint8(0);
      stream.writeUint16(this.data_reference_index);
    }
    /** @bundle writing/sampleentry.js */
    writeFooter(stream) {
      if (this.boxes) for (let i = 0; i < this.boxes.length; i++) {
        this.boxes[i].write(stream);
        this.size += this.boxes[i].size;
      }
      Log.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size);
      stream.adjustUint32(this.sizePosition, this.size);
    }
    /** @bundle writing/sampleentry.js */
    write(stream) {
      this.writeHeader(stream);
      stream.writeUint8Array(this.data);
      this.size += this.data.length;
      Log.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size);
      stream.adjustUint32(this.sizePosition, this.size);
    }
  };
  var HintSampleEntry = class extends SampleEntry {
  };
  var MetadataSampleEntry = class extends SampleEntry {
    /** @bundle box-codecs.js */
    isMetadata() {
      return true;
    }
  };
  var SubtitleSampleEntry = class extends SampleEntry {
    /** @bundle box-codecs.js */
    isSubtitle() {
      return true;
    }
  };
  var TextSampleEntry = class extends SampleEntry {
  };
  var VisualSampleEntry = class extends SampleEntry {
    parse(stream) {
      this.parseHeader(stream);
      stream.readUint16();
      stream.readUint16();
      stream.readUint32Array(3);
      this.width = stream.readUint16();
      this.height = stream.readUint16();
      this.horizresolution = stream.readUint32();
      this.vertresolution = stream.readUint32();
      stream.readUint32();
      this.frame_count = stream.readUint16();
      const compressorname_length = Math.min(31, stream.readUint8());
      this.compressorname = stream.readString(compressorname_length);
      if (compressorname_length < 31) stream.readString(31 - compressorname_length);
      this.depth = stream.readUint16();
      stream.readUint16();
      this.parseFooter(stream);
    }
    /** @bundle box-codecs.js */
    isVideo() {
      return true;
    }
    /** @bundle box-codecs.js */
    getWidth() {
      return this.width;
    }
    /** @bundle box-codecs.js */
    getHeight() {
      return this.height;
    }
    /** @bundle writing/sampleentries/sampleentry.js */
    write(stream) {
      this.writeHeader(stream);
      this.size += 70;
      stream.writeUint16(0);
      stream.writeUint16(0);
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeUint16(this.width);
      stream.writeUint16(this.height);
      stream.writeUint32(this.horizresolution);
      stream.writeUint32(this.vertresolution);
      stream.writeUint32(0);
      stream.writeUint16(this.frame_count);
      stream.writeUint8(Math.min(31, this.compressorname.length));
      stream.writeString(this.compressorname, void 0, 31);
      stream.writeUint16(this.depth);
      stream.writeInt16(-1);
      this.writeFooter(stream);
    }
  };
  var AudioSampleEntry = class extends SampleEntry {
    parse(stream) {
      this.parseHeader(stream);
      this.version = stream.readUint16();
      stream.readUint16();
      stream.readUint32();
      this.channel_count = stream.readUint16();
      this.samplesize = stream.readUint16();
      stream.readUint16();
      stream.readUint16();
      this.samplerate = stream.readUint32() / 65536;
      if (stream.isofile?.ftyp?.major_brand.includes("qt")) {
        if (this.version === 1) this.extensions = stream.readUint8Array(16);
        else if (this.version === 2) this.extensions = stream.readUint8Array(36);
      }
      this.parseFooter(stream);
    }
    /** @bundle box-codecs.js */
    isAudio() {
      return true;
    }
    /** @bundle box-codecs.js */
    getChannelCount() {
      return this.channel_count;
    }
    /** @bundle box-codecs.js */
    getSampleRate() {
      return this.samplerate;
    }
    /** @bundle box-codecs.js */
    getSampleSize() {
      return this.samplesize;
    }
    /** @bundle writing/sampleentry.js */
    write(stream) {
      this.writeHeader(stream);
      this.size += 20;
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeUint16(this.channel_count);
      stream.writeUint16(this.samplesize);
      stream.writeUint16(0);
      stream.writeUint16(0);
      stream.writeUint32(this.samplerate << 16);
      this.writeFooter(stream);
    }
  };
  var SystemSampleEntry = class extends SampleEntry {
    parse(stream) {
      this.parseHeader(stream);
      this.parseFooter(stream);
    }
    /** @bundle writing/sampleentry.js */
    write(stream) {
      this.writeHeader(stream);
      this.writeFooter(stream);
    }
  };
  var ParameterSetArray = class extends Array {
    toString() {
      let str = "<table class='inner-table'>";
      str += "<thead><tr><th>length</th><th>nalu_data</th></tr></thead>";
      str += "<tbody>";
      for (let i = 0; i < this.length; i++) {
        const nalu = this[i];
        str += "<tr>";
        str += "<td>" + nalu.length + "</td>";
        str += "<td>";
        str += nalu.data.reduce(function(str2, byte) {
          return str2 + byte.toString(16).padStart(2, "0");
        }, "0x");
        str += "</td></tr>";
      }
      str += "</tbody></table>";
      return str;
    }
  };
  var avcCBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "AVCConfigurationBox";
    }
    static {
      this.fourcc = "avcC";
    }
    parse(stream) {
      this.configurationVersion = stream.readUint8();
      this.AVCProfileIndication = stream.readUint8();
      this.profile_compatibility = stream.readUint8();
      this.AVCLevelIndication = stream.readUint8();
      this.lengthSizeMinusOne = stream.readUint8() & 3;
      this.nb_SPS_nalus = stream.readUint8() & 31;
      let toparse = this.size - this.hdr_size - 6;
      this.SPS = new ParameterSetArray();
      for (let i = 0; i < this.nb_SPS_nalus; i++) {
        const length = stream.readUint16();
        this.SPS.push({
          length,
          data: stream.readUint8Array(length)
        });
        toparse -= 2 + length;
      }
      this.nb_PPS_nalus = stream.readUint8();
      toparse--;
      this.PPS = new ParameterSetArray();
      for (let i = 0; i < this.nb_PPS_nalus; i++) {
        const length = stream.readUint16();
        this.PPS.push({
          length,
          data: stream.readUint8Array(length)
        });
        toparse -= 2 + length;
      }
      if (toparse > 0) this.ext = stream.readUint8Array(toparse);
    }
    /** @bundle writing/avcC.js */
    write(stream) {
      this.size = 7;
      for (let i = 0; i < this.SPS.length; i++) this.size += 2 + this.SPS[i].length;
      for (let i = 0; i < this.PPS.length; i++) this.size += 2 + this.PPS[i].length;
      if (this.ext) this.size += this.ext.length;
      this.writeHeader(stream);
      stream.writeUint8(this.configurationVersion);
      stream.writeUint8(this.AVCProfileIndication);
      stream.writeUint8(this.profile_compatibility);
      stream.writeUint8(this.AVCLevelIndication);
      stream.writeUint8(this.lengthSizeMinusOne + 252);
      stream.writeUint8(this.SPS.length + 224);
      for (let i = 0; i < this.SPS.length; i++) {
        stream.writeUint16(this.SPS[i].length);
        stream.writeUint8Array(this.SPS[i].data);
      }
      stream.writeUint8(this.PPS.length);
      for (let i = 0; i < this.PPS.length; i++) {
        stream.writeUint16(this.PPS[i].length);
        stream.writeUint8Array(this.PPS[i].data);
      }
      if (this.ext) stream.writeUint8Array(this.ext);
    }
  };
  var mdatBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MediaDataBox";
    }
    static {
      this.fourcc = "mdat";
    }
  };
  var idatBox = class extends Box {
    constructor(..._args2) {
      super(..._args2);
      this.box_name = "ItemDataBox";
    }
    static {
      this.fourcc = "idat";
    }
  };
  var freeBox = class extends Box {
    constructor(..._args3) {
      super(..._args3);
      this.box_name = "FreeSpaceBox";
    }
    static {
      this.fourcc = "free";
    }
  };
  var skipBox = class extends Box {
    constructor(..._args4) {
      super(..._args4);
      this.box_name = "FreeSpaceBox";
    }
    static {
      this.fourcc = "skip";
    }
  };
  var hmhdBox = class extends FullBox {
    constructor(..._args5) {
      super(..._args5);
      this.box_name = "HintMediaHeaderBox";
    }
    static {
      this.fourcc = "hmhd";
    }
  };
  var nmhdBox = class extends FullBox {
    constructor(..._args6) {
      super(..._args6);
      this.box_name = "NullMediaHeaderBox";
    }
    static {
      this.fourcc = "nmhd";
    }
  };
  var iodsBox = class extends FullBox {
    constructor(..._args7) {
      super(..._args7);
      this.box_name = "ObjectDescriptorBox";
    }
    static {
      this.fourcc = "iods";
    }
  };
  var xmlBox = class extends FullBox {
    constructor(..._args8) {
      super(..._args8);
      this.box_name = "XMLBox";
    }
    static {
      this.fourcc = "xml ";
    }
  };
  var bxmlBox = class extends FullBox {
    constructor(..._args9) {
      super(..._args9);
      this.box_name = "BinaryXMLBox";
    }
    static {
      this.fourcc = "bxml";
    }
  };
  var iproBox = class extends FullBox {
    constructor(..._args10) {
      super(..._args10);
      this.box_name = "ItemProtectionBox";
      this.sinfs = [];
    }
    static {
      this.fourcc = "ipro";
    }
    get protections() {
      return this.sinfs;
    }
  };
  var moovBox = class extends ContainerBox {
    constructor(..._args11) {
      super(..._args11);
      this.box_name = "MovieBox";
      this.traks = [];
      this.psshs = [];
      this.subBoxNames = ["trak", "pssh"];
    }
    static {
      this.fourcc = "moov";
    }
  };
  var trakBox = class extends ContainerBox {
    constructor(..._args12) {
      super(..._args12);
      this.box_name = "TrackBox";
      this.samples = [];
    }
    static {
      this.fourcc = "trak";
    }
  };
  var edtsBox = class extends ContainerBox {
    constructor(..._args13) {
      super(..._args13);
      this.box_name = "EditBox";
    }
    static {
      this.fourcc = "edts";
    }
  };
  var mdiaBox = class extends ContainerBox {
    constructor(..._args14) {
      super(..._args14);
      this.box_name = "MediaBox";
    }
    static {
      this.fourcc = "mdia";
    }
  };
  var minfBox = class extends ContainerBox {
    constructor(..._args15) {
      super(..._args15);
      this.box_name = "MediaInformationBox";
    }
    static {
      this.fourcc = "minf";
    }
  };
  var dinfBox = class extends ContainerBox {
    constructor(..._args16) {
      super(..._args16);
      this.box_name = "DataInformationBox";
    }
    static {
      this.fourcc = "dinf";
    }
  };
  var stblBox = class extends ContainerBox {
    constructor(..._args17) {
      super(..._args17);
      this.box_name = "SampleTableBox";
      this.sgpds = [];
      this.sbgps = [];
      this.subBoxNames = ["sgpd", "sbgp"];
    }
    static {
      this.fourcc = "stbl";
    }
  };
  var mvexBox = class extends ContainerBox {
    constructor(..._args18) {
      super(..._args18);
      this.box_name = "MovieExtendsBox";
      this.trexs = [];
      this.subBoxNames = ["trex"];
    }
    static {
      this.fourcc = "mvex";
    }
  };
  var moofBox = class extends ContainerBox {
    constructor(..._args19) {
      super(..._args19);
      this.box_name = "MovieFragmentBox";
      this.trafs = [];
      this.subBoxNames = ["traf"];
    }
    static {
      this.fourcc = "moof";
    }
  };
  var trafBox = class extends ContainerBox {
    constructor(..._args20) {
      super(..._args20);
      this.box_name = "TrackFragmentBox";
      this.truns = [];
      this.sgpds = [];
      this.sbgps = [];
      this.subBoxNames = [
        "trun",
        "sgpd",
        "sbgp"
      ];
    }
    static {
      this.fourcc = "traf";
    }
  };
  var vttcBox = class extends ContainerBox {
    constructor(..._args21) {
      super(..._args21);
      this.box_name = "VTTCueBox";
    }
    static {
      this.fourcc = "vttc";
    }
  };
  var mfraBox = class extends ContainerBox {
    constructor(..._args22) {
      super(..._args22);
      this.box_name = "MovieFragmentRandomAccessBox";
      this.tfras = [];
      this.subBoxNames = ["tfra"];
    }
    static {
      this.fourcc = "mfra";
    }
  };
  var mecoBox = class extends ContainerBox {
    constructor(..._args23) {
      super(..._args23);
      this.box_name = "AdditionalMetadataContainerBox";
    }
    static {
      this.fourcc = "meco";
    }
  };
  var hntiBox = class extends ContainerBox {
    constructor(..._args24) {
      super(..._args24);
      this.box_name = "trackhintinformation";
      this.subBoxNames = ["sdp ", "rtp "];
    }
    static {
      this.fourcc = "hnti";
    }
  };
  var hinfBox = class extends ContainerBox {
    constructor(..._args25) {
      super(..._args25);
      this.box_name = "hintstatisticsbox";
      this.maxrs = [];
      this.subBoxNames = ["maxr"];
    }
    static {
      this.fourcc = "hinf";
    }
  };
  var strkBox = class extends ContainerBox {
    constructor(..._args26) {
      super(..._args26);
      this.box_name = "SubTrackBox";
    }
    static {
      this.fourcc = "strk";
    }
  };
  var strdBox = class extends ContainerBox {
    constructor(..._args27) {
      super(..._args27);
      this.box_name = "SubTrackDefinitionBox";
    }
    static {
      this.fourcc = "strd";
    }
  };
  var sinfBox = class extends ContainerBox {
    constructor(..._args28) {
      super(..._args28);
      this.box_name = "ProtectionSchemeInfoBox";
    }
    static {
      this.fourcc = "sinf";
    }
  };
  var rinfBox = class extends ContainerBox {
    constructor(..._args29) {
      super(..._args29);
      this.box_name = "RestrictedSchemeInfoBox";
    }
    static {
      this.fourcc = "rinf";
    }
  };
  var schiBox = class extends ContainerBox {
    constructor(..._args30) {
      super(..._args30);
      this.box_name = "SchemeInformationBox";
    }
    static {
      this.fourcc = "schi";
    }
  };
  var trgrBox = class extends ContainerBox {
    constructor(..._args31) {
      super(..._args31);
      this.box_name = "TrackGroupBox";
    }
    static {
      this.fourcc = "trgr";
    }
  };
  var udtaBox = class extends ContainerBox {
    constructor(..._args32) {
      super(..._args32);
      this.box_name = "UserDataBox";
      this.kinds = [];
      this.strks = [];
      this.subBoxNames = ["kind", "strk"];
    }
    static {
      this.fourcc = "udta";
    }
  };
  var iprpBox = class extends ContainerBox {
    constructor(..._args33) {
      super(..._args33);
      this.box_name = "ItemPropertiesBox";
      this.ipmas = [];
      this.subBoxNames = ["ipma"];
    }
    static {
      this.fourcc = "iprp";
    }
  };
  var ipcoBox = class extends ContainerBox {
    constructor(..._args34) {
      super(..._args34);
      this.box_name = "ItemPropertyContainerBox";
      this.hvcCs = [];
      this.ispes = [];
      this.claps = [];
      this.irots = [];
      this.subBoxNames = [
        "hvcC",
        "ispe",
        "clap",
        "irot"
      ];
    }
    static {
      this.fourcc = "ipco";
    }
  };
  var grplBox = class extends ContainerBox {
    constructor(..._args35) {
      super(..._args35);
      this.box_name = "GroupsListBox";
    }
    static {
      this.fourcc = "grpl";
    }
  };
  var j2kHBox = class extends ContainerBox {
    constructor(..._args36) {
      super(..._args36);
      this.box_name = "J2KHeaderInfoBox";
    }
    static {
      this.fourcc = "j2kH";
    }
  };
  var etypBox = class extends ContainerBox {
    constructor(..._args37) {
      super(..._args37);
      this.box_name = "ExtendedTypeBox";
      this.tycos = [];
      this.subBoxNames = ["tyco"];
    }
    static {
      this.fourcc = "etyp";
    }
  };
  var povdBox = class extends ContainerBox {
    constructor(..._args38) {
      super(..._args38);
      this.box_name = "ProjectedOmniVideoBox";
      this.subBoxNames = ["prfr"];
    }
    static {
      this.fourcc = "povd";
    }
  };
  var drefBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "DataReferenceBox";
    }
    static {
      this.fourcc = "dref";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.entries = [];
      const entry_count = stream.readUint32();
      for (let i = 0; i < entry_count; i++) {
        const ret = parseOneBox(stream, false, this.size - (stream.getPosition() - this.start));
        if (ret.code === 1) {
          const box = ret.box;
          this.entries.push(box);
        } else return;
      }
    }
    /** @bundle writing/dref.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 4;
      this.writeHeader(stream);
      stream.writeUint32(this.entries.length);
      for (let i = 0; i < this.entries.length; i++) {
        this.entries[i].write(stream);
        this.size += this.entries[i].size;
      }
      Log.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size);
      stream.adjustUint32(this.sizePosition, this.size);
    }
  };
  var elngBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ExtendedLanguageBox";
    }
    static {
      this.fourcc = "elng";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.extended_language = stream.readString(this.size - this.hdr_size);
    }
    /** @bundle writing/elng.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = this.extended_language.length;
      this.writeHeader(stream);
      stream.writeString(this.extended_language);
    }
  };
  var ftypBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "FileTypeBox";
    }
    static {
      this.fourcc = "ftyp";
    }
    parse(stream) {
      let toparse = this.size - this.hdr_size;
      this.major_brand = stream.readString(4);
      this.minor_version = stream.readUint32();
      const minor_version_str = String.fromCharCode(this.minor_version >> 24, this.minor_version >> 16 & 255, this.minor_version >> 8 & 255, this.minor_version & 255);
      if (minor_version_str.match("[a-zA-Z0-9]{4}")) this.minor_version = minor_version_str;
      toparse -= 8;
      this.compatible_brands = [];
      let i = 0;
      while (toparse >= 4) {
        this.compatible_brands[i] = stream.readString(4);
        toparse -= 4;
        i++;
      }
    }
    /** @bundle writing/ftyp.js */
    write(stream) {
      this.size = 8 + 4 * this.compatible_brands.length;
      this.writeHeader(stream);
      stream.writeString(this.major_brand, void 0, 4);
      if (typeof this.minor_version === "number") stream.writeUint32(this.minor_version);
      else stream.writeString(this.minor_version, void 0, 4);
      for (let i = 0; i < this.compatible_brands.length; i++) stream.writeString(this.compatible_brands[i], void 0, 4);
    }
  };
  var hdlrBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "HandlerBox";
    }
    static {
      this.fourcc = "hdlr";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 0) {
        stream.readUint32();
        this.handler = stream.readString(4);
        stream.readUint32Array(3);
        if (!this.isEndOfBox(stream)) {
          const name_size = this.start + this.size - stream.getPosition();
          this.name = stream.readCString();
          const end = this.start + this.size - 1;
          stream.seek(end);
          if (stream.readUint8() !== 0 && name_size > 1) {
            Log.info("BoxParser", "Warning: hdlr name is not null-terminated, possibly length-prefixed string. Trimming first byte.");
            this.name = this.name.slice(1);
          }
        }
      }
    }
    /** @bundle writing/hldr.js */
    write(stream) {
      this.size = 20 + this.name.length + 1;
      this.version = 0;
      this.flags = 0;
      this.writeHeader(stream);
      stream.writeUint32(0);
      stream.writeString(this.handler, void 0, 4);
      stream.writeUint32Array([
        0,
        0,
        0
      ]);
      stream.writeCString(this.name);
    }
  };
  var hvcCBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "HEVCConfigurationBox";
    }
    static {
      this.fourcc = "hvcC";
    }
    parse(stream) {
      this.configurationVersion = stream.readUint8();
      let tmp_byte = stream.readUint8();
      this.general_profile_space = tmp_byte >> 6;
      this.general_tier_flag = (tmp_byte & 32) >> 5;
      this.general_profile_idc = tmp_byte & 31;
      this.general_profile_compatibility = stream.readUint32();
      this.general_constraint_indicator = stream.readUint8Array(6);
      this.general_level_idc = stream.readUint8();
      this.min_spatial_segmentation_idc = stream.readUint16() & 4095;
      this.parallelismType = stream.readUint8() & 3;
      this.chroma_format_idc = stream.readUint8() & 3;
      this.bit_depth_luma_minus8 = stream.readUint8() & 7;
      this.bit_depth_chroma_minus8 = stream.readUint8() & 7;
      this.avgFrameRate = stream.readUint16();
      tmp_byte = stream.readUint8();
      this.constantFrameRate = tmp_byte >> 6;
      this.numTemporalLayers = (tmp_byte & 13) >> 3;
      this.temporalIdNested = (tmp_byte & 4) >> 2;
      this.lengthSizeMinusOne = tmp_byte & 3;
      this.nalu_arrays = [];
      const numOfArrays = stream.readUint8();
      for (let i = 0; i < numOfArrays; i++) {
        const nalu_array = [];
        this.nalu_arrays.push(nalu_array);
        tmp_byte = stream.readUint8();
        nalu_array.completeness = (tmp_byte & 128) >> 7;
        nalu_array.nalu_type = tmp_byte & 63;
        const numNalus = stream.readUint16();
        for (let j = 0; j < numNalus; j++) {
          const length = stream.readUint16();
          nalu_array.push({ data: stream.readUint8Array(length) });
        }
      }
    }
    /** @bundle writing/write.js */
    write(stream) {
      this.size = 23;
      for (let i = 0; i < this.nalu_arrays.length; i++) {
        this.size += 3;
        for (let j = 0; j < this.nalu_arrays[i].length; j++) this.size += 2 + this.nalu_arrays[i][j].data.length;
      }
      this.writeHeader(stream);
      stream.writeUint8(this.configurationVersion);
      stream.writeUint8((this.general_profile_space << 6) + (this.general_tier_flag << 5) + this.general_profile_idc);
      stream.writeUint32(this.general_profile_compatibility);
      stream.writeUint8Array(this.general_constraint_indicator);
      stream.writeUint8(this.general_level_idc);
      stream.writeUint16(this.min_spatial_segmentation_idc + (15 << 24));
      stream.writeUint8(this.parallelismType + 252);
      stream.writeUint8(this.chroma_format_idc + 252);
      stream.writeUint8(this.bit_depth_luma_minus8 + 248);
      stream.writeUint8(this.bit_depth_chroma_minus8 + 248);
      stream.writeUint16(this.avgFrameRate);
      stream.writeUint8((this.constantFrameRate << 6) + (this.numTemporalLayers << 3) + (this.temporalIdNested << 2) + this.lengthSizeMinusOne);
      stream.writeUint8(this.nalu_arrays.length);
      for (let i = 0; i < this.nalu_arrays.length; i++) {
        stream.writeUint8((this.nalu_arrays[i].completeness << 7) + this.nalu_arrays[i].nalu_type);
        stream.writeUint16(this.nalu_arrays[i].length);
        for (let j = 0; j < this.nalu_arrays[i].length; j++) {
          stream.writeUint16(this.nalu_arrays[i][j].data.length);
          stream.writeUint8Array(this.nalu_arrays[i][j].data);
        }
      }
    }
  };
  var mdhdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MediaHeaderBox";
    }
    static {
      this.fourcc = "mdhd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 1) {
        this.creation_time = stream.readUint64();
        this.modification_time = stream.readUint64();
        this.timescale = stream.readUint32();
        this.duration = stream.readUint64();
      } else {
        this.creation_time = stream.readUint32();
        this.modification_time = stream.readUint32();
        this.timescale = stream.readUint32();
        this.duration = stream.readUint32();
      }
      this.parseLanguage(stream);
      stream.readUint16();
    }
    /** @bundle writing/mdhd.js */
    write(stream) {
      const useVersion1 = this.modification_time > MAX_UINT32 || this.creation_time > MAX_UINT32 || this.duration > MAX_UINT32 || this.version === 1;
      this.version = useVersion1 ? 1 : 0;
      this.size = 20;
      this.size += useVersion1 ? 12 : 0;
      this.flags = 0;
      this.writeHeader(stream);
      if (useVersion1) {
        stream.writeUint64(this.creation_time);
        stream.writeUint64(this.modification_time);
        stream.writeUint32(this.timescale);
        stream.writeUint64(this.duration);
      } else {
        stream.writeUint32(this.creation_time);
        stream.writeUint32(this.modification_time);
        stream.writeUint32(this.timescale);
        stream.writeUint32(this.duration);
      }
      stream.writeUint16(this.language);
      stream.writeUint16(0);
    }
  };
  var mehdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MovieExtendsHeaderBox";
    }
    static {
      this.fourcc = "mehd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.flags & 1) {
        Log.warn("BoxParser", "mehd box incorrectly uses flags set to 1, converting version to 1");
        this.version = 1;
      }
      if (this.version === 1) this.fragment_duration = stream.readUint64();
      else this.fragment_duration = stream.readUint32();
    }
    /** @bundle writing/mehd.js */
    write(stream) {
      const useVersion1 = this.fragment_duration > MAX_UINT32 || this.version === 1;
      this.version = useVersion1 ? 1 : 0;
      this.size = 4;
      this.size += useVersion1 ? 4 : 0;
      this.flags = 0;
      this.writeHeader(stream);
      if (useVersion1) stream.writeUint64(this.fragment_duration);
      else stream.writeUint32(this.fragment_duration);
    }
  };
  var infeBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ItemInfoEntry";
    }
    static {
      this.fourcc = "infe";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 0 || this.version === 1) {
        this.item_ID = stream.readUint16();
        this.item_protection_index = stream.readUint16();
        this.item_name = stream.readCString();
        this.content_type = stream.readCString();
        if (!this.isEndOfBox(stream)) this.content_encoding = stream.readCString();
      }
      if (this.version === 1) {
        this.extension_type = stream.readString(4);
        Log.warn("BoxParser", "Cannot parse extension type");
        stream.seek(this.start + this.size);
        return;
      }
      if (this.version >= 2) {
        if (this.version === 2) this.item_ID = stream.readUint16();
        else if (this.version === 3) this.item_ID = stream.readUint32();
        this.item_protection_index = stream.readUint16();
        this.item_type = stream.readString(4);
        this.item_name = stream.readCString();
        if (this.item_type === "mime") {
          this.content_type = stream.readCString();
          this.content_encoding = stream.readCString();
        } else if (this.item_type === "uri ") this.item_uri_type = stream.readCString();
      }
    }
  };
  var iinfBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ItemInfoBox";
    }
    static {
      this.fourcc = "iinf";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 0) this.entry_count = stream.readUint16();
      else this.entry_count = stream.readUint32();
      this.item_infos = [];
      for (let i = 0; i < this.entry_count; i++) {
        const ret = parseOneBox(stream, false, this.size - (stream.getPosition() - this.start));
        if (ret.code === 1) {
          const box = ret.box;
          if (box.type === "infe") this.item_infos[i] = box;
          else Log.error("BoxParser", "Expected 'infe' box, got " + ret.box.type, stream.isofile);
        } else return;
      }
    }
  };
  var ilocBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ItemLocationBox";
    }
    static {
      this.fourcc = "iloc";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      let byte;
      byte = stream.readUint8();
      this.offset_size = byte >> 4 & 15;
      this.length_size = byte & 15;
      byte = stream.readUint8();
      this.base_offset_size = byte >> 4 & 15;
      if (this.version === 1 || this.version === 2) this.index_size = byte & 15;
      else this.index_size = 0;
      this.items = [];
      let item_count = 0;
      if (this.version < 2) item_count = stream.readUint16();
      else if (this.version === 2) item_count = stream.readUint32();
      else throw new Error("version of iloc box not supported");
      for (let i = 0; i < item_count; i++) {
        let item_ID = 0;
        let construction_method = 0;
        let base_offset = 0;
        if (this.version < 2) item_ID = stream.readUint16();
        else if (this.version === 2) item_ID = stream.readUint32();
        else throw new Error("version of iloc box not supported");
        if (this.version === 1 || this.version === 2) construction_method = stream.readUint16() & 15;
        else construction_method = 0;
        const data_reference_index = stream.readUint16();
        switch (this.base_offset_size) {
          case 0:
            base_offset = 0;
            break;
          case 4:
            base_offset = stream.readUint32();
            break;
          case 8:
            base_offset = stream.readUint64();
            break;
          default:
            throw new Error("Error reading base offset size");
        }
        const extents = [];
        const extent_count = stream.readUint16();
        for (let j = 0; j < extent_count; j++) {
          let extent_index = 0;
          let extent_offset = 0;
          let extent_length = 0;
          if (this.version === 1 || this.version === 2) switch (this.index_size) {
            case 0:
              extent_index = 0;
              break;
            case 4:
              extent_index = stream.readUint32();
              break;
            case 8:
              extent_index = stream.readUint64();
              break;
            default:
              throw new Error("Error reading extent index");
          }
          switch (this.offset_size) {
            case 0:
              extent_offset = 0;
              break;
            case 4:
              extent_offset = stream.readUint32();
              break;
            case 8:
              extent_offset = stream.readUint64();
              break;
            default:
              throw new Error("Error reading extent index");
          }
          switch (this.length_size) {
            case 0:
              extent_length = 0;
              break;
            case 4:
              extent_length = stream.readUint32();
              break;
            case 8:
              extent_length = stream.readUint64();
              break;
            default:
              throw new Error("Error reading extent index");
          }
          extents.push({
            extent_index,
            extent_length,
            extent_offset
          });
        }
        this.items.push({
          base_offset,
          construction_method,
          item_ID,
          data_reference_index,
          extents
        });
      }
    }
  };
  var REFERENCE_TYPE_NAMES = {
    auxl: "Auxiliary image item",
    base: "Pre-derived image item base",
    cdsc: "Item describes referenced item",
    dimg: "Derived image item",
    dpnd: "Item coding dependency",
    eroi: "Region",
    evir: "EVC slice",
    exbl: "Scalable image item",
    "fdl ": "File delivery",
    font: "Font item",
    iloc: "Item data location",
    mask: "Region mask",
    mint: "Data integrity",
    pred: "Predictively coded item",
    prem: "Pre-multiplied item",
    tbas: "HEVC tile track base item",
    text: "Text item",
    thmb: "Thumbnail image item"
  };
  var irefBox = class irefBox2 extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ItemReferenceBox";
      this.references = [];
    }
    static {
      this.fourcc = "iref";
    }
    static {
      this.allowed_types = [
        "auxl",
        "base",
        "cdsc",
        "dimg",
        "dpnd",
        "eroi",
        "evir",
        "exbl",
        "fdl ",
        "font",
        "iloc",
        "mask",
        "mint",
        "pred",
        "prem",
        "tbas",
        "text",
        "thmb"
      ];
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.references = [];
      while (stream.getPosition() < this.start + this.size) {
        const ret = parseOneBox(stream, true, this.size - (stream.getPosition() - this.start));
        if (ret.code === 1) {
          let name = "Unknown item reference";
          if (!irefBox2.allowed_types.includes(ret.type)) Log.warn("BoxParser", `Unknown item reference type: '${ret.type}'`);
          else name = REFERENCE_TYPE_NAMES[ret.type];
          const box = this.version === 0 ? new SingleItemTypeReferenceBox(ret.type, ret.size, name, ret.hdr_size, ret.start) : new SingleItemTypeReferenceBoxLarge(ret.type, ret.size, name, ret.hdr_size, ret.start);
          if (box.write === Box.prototype.write && box.type !== "mdat") {
            Log.warn("BoxParser", box.type + " box writing not yet implemented, keeping unparsed data in memory for later write");
            box.parseDataAndRewind(stream);
          }
          box.parse(stream);
          this.references.push(box);
        } else return;
      }
    }
  };
  var pitmBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "PrimaryItemBox";
    }
    static {
      this.fourcc = "pitm";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 0) this.item_id = stream.readUint16();
      else this.item_id = stream.readUint32();
    }
  };
  var metaBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MetaBox";
      this.isQT = false;
    }
    static {
      this.fourcc = "meta";
    }
    parse(stream) {
      const pos = stream.getPosition();
      if (this.size > 8) {
        stream.readUint32();
        switch (stream.readString(4)) {
          case "hdlr":
          case "mhdr":
          case "keys":
          case "ilst":
          case "ctry":
          case "lang":
            this.isQT = true;
            break;
          default:
            break;
        }
        stream.seek(pos);
      }
      if (!this.isQT) this.parseFullHeader(stream);
      ContainerBox.prototype.parse.call(this, stream);
    }
  };
  var mfhdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MovieFragmentHeaderBox";
    }
    static {
      this.fourcc = "mfhd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.sequence_number = stream.readUint32();
    }
    /** @bundle writing/mfhd.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 4;
      this.writeHeader(stream);
      stream.writeUint32(this.sequence_number);
    }
  };
  var mvhdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MovieHeaderBox";
    }
    static {
      this.fourcc = "mvhd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 1) {
        this.creation_time = stream.readUint64();
        this.modification_time = stream.readUint64();
        this.timescale = stream.readUint32();
        this.duration = stream.readUint64();
      } else {
        this.creation_time = stream.readUint32();
        this.modification_time = stream.readUint32();
        this.timescale = stream.readUint32();
        this.duration = stream.readUint32();
      }
      this.rate = stream.readUint32();
      this.volume = stream.readUint16() >> 8;
      stream.readUint16();
      stream.readUint32Array(2);
      this.matrix = stream.readInt32Array(9);
      stream.readUint32Array(6);
      this.next_track_id = stream.readUint32();
    }
    /** @bundle writing/mvhd.js */
    write(stream) {
      const useVersion1 = this.modification_time > MAX_UINT32 || this.creation_time > MAX_UINT32 || this.duration > MAX_UINT32 || this.version === 1;
      this.version = useVersion1 ? 1 : 0;
      this.size = 96;
      this.size += useVersion1 ? 12 : 0;
      this.flags = 0;
      this.writeHeader(stream);
      if (useVersion1) {
        stream.writeUint64(this.creation_time);
        stream.writeUint64(this.modification_time);
        stream.writeUint32(this.timescale);
        stream.writeUint64(this.duration);
      } else {
        stream.writeUint32(this.creation_time);
        stream.writeUint32(this.modification_time);
        stream.writeUint32(this.timescale);
        stream.writeUint32(this.duration);
      }
      stream.writeUint32(this.rate);
      stream.writeUint16(this.volume << 8);
      stream.writeUint16(0);
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeInt32Array(this.matrix);
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeUint32(0);
      stream.writeUint32(this.next_track_id);
    }
    /** @bundle box-print.js */
    print(output) {
      super.printHeader(output);
      output.log(output.indent + "creation_time: " + this.creation_time);
      output.log(output.indent + "modification_time: " + this.modification_time);
      output.log(output.indent + "timescale: " + this.timescale);
      output.log(output.indent + "duration: " + this.duration);
      output.log(output.indent + "rate: " + this.rate);
      output.log(output.indent + "volume: " + (this.volume >> 8));
      output.log(output.indent + "matrix: " + this.matrix.join(", "));
      output.log(output.indent + "next_track_id: " + this.next_track_id);
    }
  };
  var mettSampleEntry = class extends MetadataSampleEntry {
    static {
      this.fourcc = "mett";
    }
    parse(stream) {
      this.parseHeader(stream);
      this.content_encoding = stream.readCString();
      this.mime_format = stream.readCString();
      this.parseFooter(stream);
    }
  };
  var metxSampleEntry = class extends MetadataSampleEntry {
    static {
      this.fourcc = "metx";
    }
    parse(stream) {
      this.parseHeader(stream);
      this.content_encoding = stream.readCString();
      this.namespace = stream.readCString();
      this.schema_location = stream.readCString();
      this.parseFooter(stream);
    }
  };
  var av1CBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "AV1CodecConfigurationBox";
    }
    static {
      this.fourcc = "av1C";
    }
    parse(stream) {
      let tmp = stream.readUint8();
      if ((tmp >> 7 & 1) !== 1) {
        Log.error("BoxParser", "av1C marker problem", stream.isofile);
        return;
      }
      this.version = tmp & 127;
      if (this.version !== 1) {
        Log.error("BoxParser", "av1C version " + this.version + " not supported", stream.isofile);
        return;
      }
      tmp = stream.readUint8();
      this.seq_profile = tmp >> 5 & 7;
      this.seq_level_idx_0 = tmp & 31;
      tmp = stream.readUint8();
      this.seq_tier_0 = tmp >> 7 & 1;
      this.high_bitdepth = tmp >> 6 & 1;
      this.twelve_bit = tmp >> 5 & 1;
      this.monochrome = tmp >> 4 & 1;
      this.chroma_subsampling_x = tmp >> 3 & 1;
      this.chroma_subsampling_y = tmp >> 2 & 1;
      this.chroma_sample_position = tmp & 3;
      tmp = stream.readUint8();
      this.reserved_1 = tmp >> 5 & 7;
      if (this.reserved_1 !== 0) {
        Log.error("BoxParser", "av1C reserved_1 parsing problem", stream.isofile);
        return;
      }
      this.initial_presentation_delay_present = tmp >> 4 & 1;
      if (this.initial_presentation_delay_present === 1) this.initial_presentation_delay_minus_one = tmp & 15;
      else {
        this.reserved_2 = tmp & 15;
        if (this.reserved_2 !== 0) {
          Log.error("BoxParser", "av1C reserved_2 parsing problem", stream.isofile);
          return;
        }
      }
      const configOBUs_length = this.size - this.hdr_size - 4;
      this.configOBUs = stream.readUint8Array(configOBUs_length);
    }
  };
  var esdsBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ElementaryStreamDescriptorBox";
    }
    static {
      this.fourcc = "esds";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const esd_data = stream.readUint8Array(this.size - this.hdr_size);
      if ("MPEG4DescriptorParser" in DescriptorRegistry) {
        const esd_parser = new DescriptorRegistry.MPEG4DescriptorParser();
        this.esd = esd_parser.parseOneDescriptor(new DataStream(esd_data.buffer, 0));
      }
    }
  };
  var waveBox = class extends ContainerBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "siDecompressionParamBox";
    }
    static {
      this.fourcc = "wave";
    }
  };
  var lvcCBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "LCEVCConfigurationBox";
    }
    static {
      this.fourcc = "lvcC";
    }
    parse(stream) {
      this.configurationVersion = stream.readUint8();
      if (this.configurationVersion !== 1) {
        Log.error("BoxParser", "lvcC version " + this.configurationVersion + " not supported", stream.isofile);
        return;
      }
      this.LCEVCProfileIndication = stream.readUint8();
      this.LCEVCLevelIndication = stream.readUint8();
      let tmp_byte = stream.readUint8();
      this.chroma_format_idc = tmp_byte >> 6 & 3;
      this.bit_depth_luma_minus8 = tmp_byte >> 3 & 7;
      this.bit_depth_chroma_minus8 = tmp_byte & 7;
      tmp_byte = stream.readUint8();
      this.lengthSizeMinusOne = tmp_byte >> 6 & 3;
      let reserved = tmp_byte & 63;
      if (reserved !== 63) {
        Log.error("BoxParser", "lvcC reserved parsing problem", stream.isofile);
        return;
      }
      this.pic_width_in_luma_samples = stream.readUint32();
      this.pic_height_in_luma_samples = stream.readUint32();
      tmp_byte = stream.readUint8();
      this.sc_in_stream = tmp_byte >> 7 & 1;
      this.gc_in_stream = tmp_byte >> 6 & 1;
      this.ai_in_stream = tmp_byte >> 5 & 1;
      reserved = tmp_byte & 31;
      if (reserved !== 31) {
        Log.error("BoxParser", "lvcC reserved parsing problem", stream.isofile);
        return;
      }
      this.nalu_arrays = [];
      const numOfArrays = stream.readUint8();
      for (let i = 0; i < numOfArrays; i++) {
        const nalu_array = [];
        this.nalu_arrays.push(nalu_array);
        tmp_byte = stream.readUint8();
        reserved = tmp_byte >> 6 & 3;
        if (reserved !== 0) {
          Log.error("BoxParser", "lvcC reserved parsing problem", stream.isofile);
          return;
        }
        nalu_array.nalu_type = tmp_byte & 63;
        const numOfNalus = stream.readUint16();
        for (let j = 0; j < numOfNalus; j++) {
          const length = stream.readUint16();
          nalu_array.push({ data: stream.readUint8Array(length) });
        }
      }
    }
  };
  var vpcCBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "VPCodecConfigurationRecord";
    }
    static {
      this.fourcc = "vpcC";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 1) {
        this.profile = stream.readUint8();
        this.level = stream.readUint8();
        const tmp = stream.readUint8();
        this.bitDepth = tmp >> 4;
        this.chromaSubsampling = tmp >> 1 & 7;
        this.videoFullRangeFlag = tmp & 1;
        this.colourPrimaries = stream.readUint8();
        this.transferCharacteristics = stream.readUint8();
        this.matrixCoefficients = stream.readUint8();
        this.codecIntializationDataSize = stream.readUint16();
        this.codecIntializationData = stream.readUint8Array(this.codecIntializationDataSize);
      } else {
        this.profile = stream.readUint8();
        this.level = stream.readUint8();
        let tmp = stream.readUint8();
        this.bitDepth = tmp >> 4 & 15;
        this.colorSpace = tmp & 15;
        tmp = stream.readUint8();
        this.chromaSubsampling = tmp >> 4 & 15;
        this.transferFunction = tmp >> 1 & 7;
        this.videoFullRangeFlag = tmp & 1;
        this.codecIntializationDataSize = stream.readUint16();
        this.codecIntializationData = stream.readUint8Array(this.codecIntializationDataSize);
      }
    }
  };
  var vvcCBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "VvcConfigurationBox";
    }
    static {
      this.fourcc = "vvcC";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const bitReader = {
        held_bits: void 0,
        num_held_bits: 0,
        stream_read_1_bytes: function(strm) {
          this.held_bits = strm.readUint8();
          this.num_held_bits = 8;
        },
        stream_read_2_bytes: function(strm) {
          this.held_bits = strm.readUint16();
          this.num_held_bits = 16;
        },
        extract_bits: function(num_bits) {
          const ret = this.held_bits >> this.num_held_bits - num_bits & (1 << num_bits) - 1;
          this.num_held_bits -= num_bits;
          return ret;
        }
      };
      bitReader.stream_read_1_bytes(stream);
      bitReader.extract_bits(5);
      this.lengthSizeMinusOne = bitReader.extract_bits(2);
      this.ptl_present_flag = bitReader.extract_bits(1);
      if (this.ptl_present_flag) {
        bitReader.stream_read_2_bytes(stream);
        this.ols_idx = bitReader.extract_bits(9);
        this.num_sublayers = bitReader.extract_bits(3);
        this.constant_frame_rate = bitReader.extract_bits(2);
        this.chroma_format_idc = bitReader.extract_bits(2);
        bitReader.stream_read_1_bytes(stream);
        this.bit_depth_minus8 = bitReader.extract_bits(3);
        bitReader.extract_bits(5);
        bitReader.stream_read_2_bytes(stream);
        bitReader.extract_bits(2);
        this.num_bytes_constraint_info = bitReader.extract_bits(6);
        this.general_profile_idc = bitReader.extract_bits(7);
        this.general_tier_flag = bitReader.extract_bits(1);
        this.general_level_idc = stream.readUint8();
        bitReader.stream_read_1_bytes(stream);
        this.ptl_frame_only_constraint_flag = bitReader.extract_bits(1);
        this.ptl_multilayer_enabled_flag = bitReader.extract_bits(1);
        this.general_constraint_info = new Uint8Array(this.num_bytes_constraint_info);
        if (this.num_bytes_constraint_info) {
          for (let i = 0; i < this.num_bytes_constraint_info - 1; i++) {
            const cnstr1 = bitReader.extract_bits(6);
            bitReader.stream_read_1_bytes(stream);
            const cnstr2 = bitReader.extract_bits(2);
            this.general_constraint_info[i] = cnstr1 << 2 | cnstr2;
          }
          this.general_constraint_info[this.num_bytes_constraint_info - 1] = bitReader.extract_bits(6);
        } else bitReader.extract_bits(6);
        if (this.num_sublayers > 1) {
          bitReader.stream_read_1_bytes(stream);
          this.ptl_sublayer_present_mask = 0;
          for (let j = this.num_sublayers - 2; j >= 0; --j) {
            const val = bitReader.extract_bits(1);
            this.ptl_sublayer_present_mask |= val << j;
          }
          for (let j = this.num_sublayers; j <= 8 && this.num_sublayers > 1; ++j) bitReader.extract_bits(1);
          this.sublayer_level_idc = [];
          for (let j = this.num_sublayers - 2; j >= 0; --j) if (this.ptl_sublayer_present_mask & 1 << j) this.sublayer_level_idc[j] = stream.readUint8();
        }
        this.ptl_num_sub_profiles = stream.readUint8();
        this.general_sub_profile_idc = [];
        if (this.ptl_num_sub_profiles) for (let i = 0; i < this.ptl_num_sub_profiles; i++) this.general_sub_profile_idc.push(stream.readUint32());
        this.max_picture_width = stream.readUint16();
        this.max_picture_height = stream.readUint16();
        this.avg_frame_rate = stream.readUint16();
      }
      const VVC_NALU_OPI = 12;
      const VVC_NALU_DEC_PARAM = 13;
      this.nalu_arrays = [];
      const num_of_arrays = stream.readUint8();
      for (let i = 0; i < num_of_arrays; i++) {
        const nalu_array = [];
        this.nalu_arrays.push(nalu_array);
        bitReader.stream_read_1_bytes(stream);
        nalu_array.completeness = bitReader.extract_bits(1);
        bitReader.extract_bits(2);
        nalu_array.nalu_type = bitReader.extract_bits(5);
        let numNalus = 1;
        if (nalu_array.nalu_type !== VVC_NALU_DEC_PARAM && nalu_array.nalu_type !== VVC_NALU_OPI) numNalus = stream.readUint16();
        for (let j = 0; j < numNalus; j++) {
          const len = stream.readUint16();
          nalu_array.push({
            data: stream.readUint8Array(len),
            length: len
          });
        }
      }
    }
  };
  var colrBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ColourInformationBox";
    }
    static {
      this.fourcc = "colr";
    }
    parse(stream) {
      this.colour_type = stream.readString(4);
      if (this.colour_type === "nclx") {
        this.colour_primaries = stream.readUint16();
        this.transfer_characteristics = stream.readUint16();
        this.matrix_coefficients = stream.readUint16();
        const tmp = stream.readUint8();
        this.full_range_flag = tmp >> 7;
      } else if (this.colour_type === "rICC") this.ICC_profile = stream.readUint8Array(this.size - 4);
      else if (this.colour_type === "prof") this.ICC_profile = stream.readUint8Array(this.size - 4);
    }
  };
  function decimalToHex(d, padding) {
    let hex = Number(d).toString(16);
    padding = typeof padding === "undefined" ? 2 : padding;
    while (hex.length < padding) hex = "0" + hex;
    return hex;
  }
  var avcCSampleEntryBase = class extends VisualSampleEntry {
    /** @bundle box-codecs.js */
    getCodec() {
      const baseCodec = super.getCodec();
      if (this.avcC) return `${baseCodec}.${decimalToHex(this.avcC.AVCProfileIndication)}${decimalToHex(this.avcC.profile_compatibility)}${decimalToHex(this.avcC.AVCLevelIndication)}`;
      else return baseCodec;
    }
  };
  var avc1SampleEntry = class extends avcCSampleEntryBase {
    constructor(..._args) {
      super(..._args);
      this.box_name = "AVCSampleEntry";
    }
    static {
      this.fourcc = "avc1";
    }
  };
  var avc2SampleEntry = class extends avcCSampleEntryBase {
    constructor(..._args2) {
      super(..._args2);
      this.box_name = "AVC2SampleEntry";
    }
    static {
      this.fourcc = "avc2";
    }
  };
  var avc3SampleEntry = class extends avcCSampleEntryBase {
    constructor(..._args3) {
      super(..._args3);
      this.box_name = "AVCSampleEntry";
    }
    static {
      this.fourcc = "avc3";
    }
  };
  var avc4SampleEntry = class extends avcCSampleEntryBase {
    constructor(..._args4) {
      super(..._args4);
      this.box_name = "AVC2SampleEntry";
    }
    static {
      this.fourcc = "avc4";
    }
  };
  var av01SampleEntry = class extends VisualSampleEntry {
    constructor(..._args5) {
      super(..._args5);
      this.box_name = "AV1SampleEntry";
    }
    static {
      this.fourcc = "av01";
    }
    /** @bundle box-codecs.js */
    getCodec() {
      const baseCodec = super.getCodec();
      const level_idx_0 = this.av1C.seq_level_idx_0;
      const level = level_idx_0 < 10 ? "0" + level_idx_0 : level_idx_0;
      let bitdepth;
      if (this.av1C.seq_profile === 2 && this.av1C.high_bitdepth === 1) bitdepth = this.av1C.twelve_bit === 1 ? "12" : "10";
      else if (this.av1C.seq_profile <= 2) bitdepth = this.av1C.high_bitdepth === 1 ? "10" : "08";
      return baseCodec + "." + this.av1C.seq_profile + "." + level + (this.av1C.seq_tier_0 ? "H" : "M") + "." + bitdepth;
    }
  };
  var dav1SampleEntry = class extends VisualSampleEntry {
    static {
      this.fourcc = "dav1";
    }
  };
  var hvcCSampleEntryBase = class extends VisualSampleEntry {
    /** @bundle box-codecs.js */
    getCodec() {
      let baseCodec = super.getCodec();
      if (this.hvcC) {
        baseCodec += ".";
        switch (this.hvcC.general_profile_space) {
          case 0:
            baseCodec += "";
            break;
          case 1:
            baseCodec += "A";
            break;
          case 2:
            baseCodec += "B";
            break;
          case 3:
            baseCodec += "C";
            break;
        }
        baseCodec += this.hvcC.general_profile_idc;
        baseCodec += ".";
        let val = this.hvcC.general_profile_compatibility;
        let reversed = 0;
        for (let i = 0; i < 32; i++) {
          reversed |= val & 1;
          if (i === 31) break;
          reversed <<= 1;
          val >>= 1;
        }
        baseCodec += decimalToHex(reversed, 0);
        baseCodec += ".";
        if (this.hvcC.general_tier_flag === 0) baseCodec += "L";
        else baseCodec += "H";
        baseCodec += this.hvcC.general_level_idc;
        let hasByte = false;
        let constraint_string = "";
        for (let i = 5; i >= 0; i--) if (this.hvcC.general_constraint_indicator[i] || hasByte) {
          constraint_string = "." + decimalToHex(this.hvcC.general_constraint_indicator[i], 0) + constraint_string;
          hasByte = true;
        }
        baseCodec += constraint_string;
      }
      return baseCodec;
    }
  };
  var hvc1SampleEntry = class extends hvcCSampleEntryBase {
    constructor(..._args6) {
      super(..._args6);
      this.box_name = "HEVCSampleEntry";
    }
    static {
      this.fourcc = "hvc1";
    }
  };
  var hvc2SampleEntry = class extends hvcCSampleEntryBase {
    static {
      this.fourcc = "hvc2";
    }
  };
  var hev1SampleEntry = class extends hvcCSampleEntryBase {
    constructor(..._args7) {
      super(..._args7);
      this.box_name = "HEVCSampleEntry";
      this.colrs = [];
      this.subBoxNames = ["colr"];
    }
    static {
      this.fourcc = "hev1";
    }
  };
  var hev2SampleEntry = class extends hvcCSampleEntryBase {
    static {
      this.fourcc = "hev2";
    }
  };
  var hvt1SampleEntry = class extends VisualSampleEntry {
    constructor(..._args8) {
      super(..._args8);
      this.box_name = "HEVCTileSampleSampleEntry";
    }
    static {
      this.fourcc = "hvt1";
    }
  };
  var lhe1SampleEntry = class extends VisualSampleEntry {
    constructor(..._args9) {
      super(..._args9);
      this.box_name = "LHEVCSampleEntry";
    }
    static {
      this.fourcc = "lhe1";
    }
  };
  var lhv1SampleEntry = class extends VisualSampleEntry {
    constructor(..._args10) {
      super(..._args10);
      this.box_name = "LHEVCSampleEntry";
    }
    static {
      this.fourcc = "lhv1";
    }
  };
  var lvc1SampleEntry = class extends VisualSampleEntry {
    constructor(..._args11) {
      super(..._args11);
      this.box_name = "LCEVCSampleEntry";
    }
    static {
      this.fourcc = "lvc1";
    }
    /** @bundle box-codecs.js */
    getCodec() {
      let baseCodec = super.getCodec();
      if (this.lvcC) {
        baseCodec += ".";
        baseCodec += "vprf";
        baseCodec += this.lvcC.LCEVCProfileIndication;
        baseCodec += ".";
        baseCodec += "vlev";
        baseCodec += this.lvcC.LCEVCLevelIndication;
      }
      return baseCodec;
    }
  };
  var dvh1SampleEntry = class extends VisualSampleEntry {
    static {
      this.fourcc = "dvh1";
    }
  };
  var dvheSampleEntry = class extends VisualSampleEntry {
    static {
      this.fourcc = "dvhe";
    }
  };
  var vvcCSampleEntryBase = class extends VisualSampleEntry {
    getCodec() {
      let baseCodec = super.getCodec();
      if (this.vvcC) {
        baseCodec += "." + this.vvcC.general_profile_idc;
        if (this.vvcC.general_tier_flag) baseCodec += ".H";
        else baseCodec += ".L";
        baseCodec += this.vvcC.general_level_idc;
        let constraint_string = "";
        if (this.vvcC.general_constraint_info) {
          const bytes = [];
          let byte = 0;
          byte |= this.vvcC.ptl_frame_only_constraint_flag << 7;
          byte |= this.vvcC.ptl_multilayer_enabled_flag << 6;
          let last_nonzero;
          for (let i = 0; i < this.vvcC.general_constraint_info.length; ++i) {
            byte |= this.vvcC.general_constraint_info[i] >> 2 & 63;
            bytes.push(byte);
            if (byte) last_nonzero = i;
            byte = this.vvcC.general_constraint_info[i] >> 2 & 3;
          }
          if (last_nonzero === void 0) constraint_string = ".CA";
          else {
            constraint_string = ".C";
            const base32_chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
            let held_bits = 0;
            let num_held_bits = 0;
            for (let i = 0; i <= last_nonzero; ++i) {
              held_bits = held_bits << 8 | bytes[i];
              num_held_bits += 8;
              while (num_held_bits >= 5) {
                const val = held_bits >> num_held_bits - 5 & 31;
                constraint_string += base32_chars[val];
                num_held_bits -= 5;
                held_bits &= (1 << num_held_bits) - 1;
              }
            }
            if (num_held_bits) {
              held_bits <<= 5 - num_held_bits;
              constraint_string += base32_chars[held_bits & 31];
            }
          }
        }
        baseCodec += constraint_string;
      }
      return baseCodec;
    }
  };
  var vvc1SampleEntry = class extends vvcCSampleEntryBase {
    constructor(..._args12) {
      super(..._args12);
      this.box_name = "VvcSampleEntry";
    }
    static {
      this.fourcc = "vvc1";
    }
  };
  var vvi1SampleEntry = class extends vvcCSampleEntryBase {
    constructor(..._args13) {
      super(..._args13);
      this.box_name = "VvcSampleEntry";
    }
    static {
      this.fourcc = "vvi1";
    }
  };
  var vvs1SampleEntry = class extends VisualSampleEntry {
    constructor(..._args14) {
      super(..._args14);
      this.box_name = "VvcSampleEntry";
    }
    static {
      this.fourcc = "vvs1";
    }
  };
  var vvcNSampleEntry = class extends VisualSampleEntry {
    constructor(..._args15) {
      super(..._args15);
      this.box_name = "VvcNonVCLSampleEntry";
    }
    static {
      this.fourcc = "vvcN";
    }
  };
  var vpcCSampleEntryBase = class extends VisualSampleEntry {
    getCodec() {
      const baseCodec = super.getCodec();
      let level = this.vpcC.level;
      if (level === 0) level = "00";
      let bitDepth = this.vpcC.bitDepth;
      if (bitDepth === 8) bitDepth = "08";
      return `${baseCodec}.0${this.vpcC.profile}.${level}.${bitDepth}`;
    }
  };
  var vp08SampleEntry = class extends vpcCSampleEntryBase {
    static {
      this.fourcc = "vp08";
    }
  };
  var vp09SampleEntry = class extends vpcCSampleEntryBase {
    static {
      this.fourcc = "vp09";
    }
  };
  var avs3SampleEntry = class extends VisualSampleEntry {
    static {
      this.fourcc = "avs3";
    }
  };
  var j2kiSampleEntry = class extends VisualSampleEntry {
    constructor(..._args16) {
      super(..._args16);
      this.box_name = "J2KSampleEntry";
    }
    static {
      this.fourcc = "j2ki";
    }
  };
  var mjp2SampleEntry = class extends VisualSampleEntry {
    static {
      this.fourcc = "mjp2";
    }
  };
  var mjpgSampleEntry = class extends VisualSampleEntry {
    static {
      this.fourcc = "mjpg";
    }
  };
  var uncvSampleEntry = class extends VisualSampleEntry {
    constructor(..._args17) {
      super(..._args17);
      this.box_name = "UncompressedVideoSampleEntry";
    }
    static {
      this.fourcc = "uncv";
    }
  };
  var mp4vSampleEntry = class extends VisualSampleEntry {
    constructor(..._args18) {
      super(..._args18);
      this.box_name = "MP4VisualSampleEntry";
    }
    static {
      this.fourcc = "mp4v";
    }
  };
  var mp4aSampleEntry = class extends AudioSampleEntry {
    constructor(..._args19) {
      super(..._args19);
      this.box_name = "MP4AudioSampleEntry";
    }
    static {
      this.fourcc = "mp4a";
    }
    getCodec() {
      const baseCodec = super.getCodec();
      const esds = this.esds ?? this.wave?.esds;
      if (esds && esds.esd) {
        const oti = esds.esd.getOTI();
        const dsi = esds.esd.getAudioConfig();
        return baseCodec + "." + decimalToHex(oti) + (dsi ? "." + dsi : "");
      } else return baseCodec;
    }
  };
  var m4aeSampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "m4ae";
    }
  };
  var ac_3SampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "ac-3";
    }
  };
  var ac_4SampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "ac-4";
    }
  };
  var ec_3SampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "ec-3";
    }
  };
  var OpusSampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "Opus";
    }
  };
  var mha1SampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "mha1";
    }
  };
  var mha2SampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "mha2";
    }
  };
  var mhm1SampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "mhm1";
    }
  };
  var mhm2SampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "mhm2";
    }
  };
  var fLaCSampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "fLaC";
    }
  };
  var encvSampleEntry = class extends VisualSampleEntry {
    static {
      this.fourcc = "encv";
    }
  };
  var encaSampleEntry = class extends AudioSampleEntry {
    static {
      this.fourcc = "enca";
    }
  };
  var encuSampleEntry = class extends SubtitleSampleEntry {
    constructor(..._args20) {
      super(..._args20);
      this.subBoxNames = ["sinf"];
      this.sinfs = [];
    }
    static {
      this.fourcc = "encu";
    }
  };
  var encsSampleEntry = class extends SystemSampleEntry {
    constructor(..._args21) {
      super(..._args21);
      this.subBoxNames = ["sinf"];
      this.sinfs = [];
    }
    static {
      this.fourcc = "encs";
    }
  };
  var mp4sSampleEntry = class extends SystemSampleEntry {
    static {
      this.fourcc = "mp4s";
    }
  };
  var enctSampleEntry = class extends TextSampleEntry {
    constructor(..._args22) {
      super(..._args22);
      this.subBoxNames = ["sinf"];
      this.sinfs = [];
    }
    static {
      this.fourcc = "enct";
    }
  };
  var encmSampleEntry = class extends MetadataSampleEntry {
    constructor(..._args23) {
      super(..._args23);
      this.subBoxNames = ["sinf"];
      this.sinfs = [];
    }
    static {
      this.fourcc = "encm";
    }
  };
  var resvSampleEntry = class extends VisualSampleEntry {
    constructor(..._args24) {
      super(..._args24);
      this.box_name = "RestrictedVideoSampleEntry";
    }
    static {
      this.fourcc = "resv";
    }
  };
  var sbttSampleEntry = class extends SubtitleSampleEntry {
    static {
      this.fourcc = "sbtt";
    }
    parse(stream) {
      this.parseHeader(stream);
      this.content_encoding = stream.readCString();
      this.mime_format = stream.readCString();
      this.parseFooter(stream);
    }
  };
  var stppSampleEntry = class extends SubtitleSampleEntry {
    static {
      this.fourcc = "stpp";
    }
    parse(stream) {
      this.parseHeader(stream);
      this.namespace = stream.readCString();
      this.schema_location = stream.readCString();
      this.auxiliary_mime_types = stream.readCString();
      this.parseFooter(stream);
    }
    /** @bundle writing/sampleentry.js */
    write(stream) {
      this.writeHeader(stream);
      this.size += this.namespace.length + 1 + this.schema_location.length + 1 + this.auxiliary_mime_types.length + 1;
      stream.writeCString(this.namespace);
      stream.writeCString(this.schema_location);
      stream.writeCString(this.auxiliary_mime_types);
      this.writeFooter(stream);
    }
  };
  var stxtSampleEntry = class extends SubtitleSampleEntry {
    static {
      this.fourcc = "stxt";
    }
    parse(stream) {
      this.parseHeader(stream);
      this.content_encoding = stream.readCString();
      this.mime_format = stream.readCString();
      this.parseFooter(stream);
    }
    getCodec() {
      const baseCodec = super.getCodec();
      if (this.mime_format) return baseCodec + "." + this.mime_format;
      else return baseCodec;
    }
  };
  var tx3gSampleEntry = class extends SubtitleSampleEntry {
    static {
      this.fourcc = "tx3g";
    }
    parse(stream) {
      this.parseHeader(stream);
      this.displayFlags = stream.readUint32();
      this.horizontal_justification = stream.readInt8();
      this.vertical_justification = stream.readInt8();
      this.bg_color_rgba = stream.readUint8Array(4);
      this.box_record = stream.readInt16Array(4);
      this.style_record = stream.readUint8Array(12);
      this.parseFooter(stream);
    }
  };
  var wvttSampleEntry = class extends MetadataSampleEntry {
    static {
      this.fourcc = "wvtt";
    }
    parse(stream) {
      this.parseHeader(stream);
      this.parseFooter(stream);
    }
  };
  var sbgpBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleToGroupBox";
    }
    static {
      this.fourcc = "sbgp";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.grouping_type = stream.readString(4);
      if (this.version === 1) this.grouping_type_parameter = stream.readUint32();
      else this.grouping_type_parameter = 0;
      this.entries = [];
      const entry_count = stream.readUint32();
      for (let i = 0; i < entry_count; i++) this.entries.push({
        sample_count: stream.readInt32(),
        group_description_index: stream.readInt32()
      });
    }
    /** @bundle writing/sbgp.js */
    write(stream) {
      if (this.grouping_type_parameter) this.version = 1;
      else this.version = 0;
      this.flags = 0;
      this.size = 8 + 8 * this.entries.length + (this.version === 1 ? 4 : 0);
      this.writeHeader(stream);
      stream.writeString(this.grouping_type, void 0, 4);
      if (this.version === 1) stream.writeUint32(this.grouping_type_parameter);
      stream.writeUint32(this.entries.length);
      for (let i = 0; i < this.entries.length; i++) {
        const entry = this.entries[i];
        stream.writeInt32(entry.sample_count);
        stream.writeInt32(entry.group_description_index);
      }
    }
  };
  var sdtpBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleDependencyTypeBox";
    }
    static {
      this.fourcc = "sdtp";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const count = this.size - this.hdr_size;
      this.is_leading = [];
      this.sample_depends_on = [];
      this.sample_is_depended_on = [];
      this.sample_has_redundancy = [];
      for (let i = 0; i < count; i++) {
        const tmp_byte = stream.readUint8();
        this.is_leading[i] = tmp_byte >> 6;
        this.sample_depends_on[i] = tmp_byte >> 4 & 3;
        this.sample_is_depended_on[i] = tmp_byte >> 2 & 3;
        this.sample_has_redundancy[i] = tmp_byte & 3;
      }
    }
  };
  var sgpdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleGroupDescriptionBox";
    }
    static {
      this.fourcc = "sgpd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.grouping_type = stream.readString(4);
      Log.debug("BoxParser", "Found Sample Groups of type " + this.grouping_type);
      if (this.version === 1) this.default_length = stream.readUint32();
      else this.default_length = 0;
      if (this.version >= 2) this.default_group_description_index = stream.readUint32();
      this.entries = [];
      const entry_count = stream.readUint32();
      for (let i = 0; i < entry_count; i++) {
        let entry;
        if (this.grouping_type in BoxRegistry.sampleGroupEntry) entry = new BoxRegistry.sampleGroupEntry[this.grouping_type](this.grouping_type);
        else entry = new SampleGroupEntry(this.grouping_type);
        this.entries.push(entry);
        if (this.version === 1) if (this.default_length === 0) entry.description_length = stream.readUint32();
        else entry.description_length = this.default_length;
        else entry.description_length = this.default_length;
        if (entry.write === SampleGroupEntry.prototype.write) {
          Log.info("BoxParser", "SampleGroup for type " + this.grouping_type + " writing not yet implemented, keeping unparsed data in memory for later write");
          entry.data = stream.readUint8Array(entry.description_length);
          stream.seek(stream.getPosition() - entry.description_length);
        }
        entry.parse(stream);
      }
    }
    /** @bundle writing/sgpd.js */
    write(stream) {
      this.flags = 0;
      this.size = 12;
      for (let i = 0; i < this.entries.length; i++) {
        const entry = this.entries[i];
        if (this.version === 1) {
          if (this.default_length === 0) this.size += 4;
          this.size += entry.data.length;
        }
      }
      this.writeHeader(stream);
      stream.writeString(this.grouping_type, void 0, 4);
      if (this.version === 1) stream.writeUint32(this.default_length);
      if (this.version >= 2) stream.writeUint32(this.default_sample_description_index);
      stream.writeUint32(this.entries.length);
      for (let i = 0; i < this.entries.length; i++) {
        const entry = this.entries[i];
        if (this.version === 1) {
          if (this.default_length === 0) stream.writeUint32(entry.description_length);
        }
        entry.write(stream);
      }
    }
  };
  var sidxBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CompressedSegmentIndexBox";
    }
    static {
      this.fourcc = "sidx";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.reference_ID = stream.readUint32();
      this.timescale = stream.readUint32();
      if (this.version === 0) {
        this.earliest_presentation_time = stream.readUint32();
        this.first_offset = stream.readUint32();
      } else {
        this.earliest_presentation_time = stream.readUint64();
        this.first_offset = stream.readUint64();
      }
      stream.readUint16();
      this.references = [];
      const count = stream.readUint16();
      for (let i = 0; i < count; i++) {
        const type = stream.readUint32();
        const subsegment_duration = stream.readUint32();
        const sap = stream.readUint32();
        this.references.push({
          reference_type: type >> 31 & 1,
          referenced_size: type & 2147483647,
          subsegment_duration,
          starts_with_SAP: sap >> 31 & 1,
          SAP_type: sap >> 28 & 7,
          SAP_delta_time: sap & 268435455
        });
      }
    }
    /** @bundle writing/sidx.js */
    write(stream) {
      const useVersion1 = this.earliest_presentation_time > MAX_UINT32 || this.first_offset > MAX_UINT32 || this.version === 1;
      this.version = useVersion1 ? 1 : 0;
      this.size = 12 + 12 * this.references.length;
      this.size += useVersion1 ? 16 : 8;
      this.flags = 0;
      this.writeHeader(stream);
      stream.writeUint32(this.reference_ID);
      stream.writeUint32(this.timescale);
      if (useVersion1) {
        stream.writeUint64(this.earliest_presentation_time);
        stream.writeUint64(this.first_offset);
      } else {
        stream.writeUint32(this.earliest_presentation_time);
        stream.writeUint32(this.first_offset);
      }
      stream.writeUint16(0);
      stream.writeUint16(this.references.length);
      for (let i = 0; i < this.references.length; i++) {
        const ref = this.references[i];
        stream.writeUint32(ref.reference_type << 31 | ref.referenced_size);
        stream.writeUint32(ref.subsegment_duration);
        stream.writeUint32(ref.starts_with_SAP << 31 | ref.SAP_type << 28 | ref.SAP_delta_time);
      }
    }
  };
  var smhdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SoundMediaHeaderBox";
    }
    static {
      this.fourcc = "smhd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.balance = stream.readUint16();
      stream.readUint16();
    }
    /** @bundle writing/smhd.js */
    write(stream) {
      this.version = 0;
      this.size = 4;
      this.writeHeader(stream);
      stream.writeUint16(this.balance);
      stream.writeUint16(0);
    }
  };
  var stcoBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ChunkOffsetBox";
    }
    static {
      this.fourcc = "stco";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      this.chunk_offsets = [];
      if (this.version === 0) for (let i = 0; i < entry_count; i++) this.chunk_offsets.push(stream.readUint32());
    }
    /** @bundle writings/stco.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 4 + 4 * this.chunk_offsets.length;
      this.writeHeader(stream);
      stream.writeUint32(this.chunk_offsets.length);
      stream.writeUint32Array(this.chunk_offsets);
    }
    /** @bundle box-unpack.js */
    unpack(samples) {
      for (let i = 0; i < this.chunk_offsets.length; i++) samples[i].offset = this.chunk_offsets[i];
    }
  };
  var sthdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SubtitleMediaHeaderBox";
    }
    static {
      this.fourcc = "sthd";
    }
  };
  var stscBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleToChunkBox";
    }
    static {
      this.fourcc = "stsc";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      this.first_chunk = [];
      this.samples_per_chunk = [];
      this.sample_description_index = [];
      if (this.version === 0) for (let i = 0; i < entry_count; i++) {
        this.first_chunk.push(stream.readUint32());
        this.samples_per_chunk.push(stream.readUint32());
        this.sample_description_index.push(stream.readUint32());
      }
    }
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 4 + 12 * this.first_chunk.length;
      this.writeHeader(stream);
      stream.writeUint32(this.first_chunk.length);
      for (let i = 0; i < this.first_chunk.length; i++) {
        stream.writeUint32(this.first_chunk[i]);
        stream.writeUint32(this.samples_per_chunk[i]);
        stream.writeUint32(this.sample_description_index[i]);
      }
    }
    unpack(samples) {
      let l = 0;
      let m = 0;
      for (let i = 0; i < this.first_chunk.length; i++) for (let j = 0; j < (i + 1 < this.first_chunk.length ? this.first_chunk[i + 1] : Infinity); j++) {
        m++;
        for (let k = 0; k < this.samples_per_chunk[i]; k++) {
          if (samples[l]) {
            samples[l].description_index = this.sample_description_index[i];
            samples[l].chunk_index = m;
          } else return;
          l++;
        }
      }
    }
  };
  var stsdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleDescriptionBox";
    }
    static {
      this.fourcc = "stsd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.entries = [];
      const entryCount = stream.readUint32();
      for (let i = 1; i <= entryCount; i++) {
        const ret = parseOneBox(stream, true, this.size - (stream.getPosition() - this.start));
        if (ret.code === 1) {
          let box;
          if (ret.type in BoxRegistry.sampleEntry) {
            box = new BoxRegistry.sampleEntry[ret.type](ret.size);
            box.hdr_size = ret.hdr_size;
            box.start = ret.start;
          } else {
            Log.warn("BoxParser", `Unknown sample entry type: '${ret.type}'`);
            box = new SampleEntry(ret.size, ret.hdr_size, ret.start);
            box.type = ret.type;
          }
          if (box.write === SampleEntry.prototype.write) {
            Log.info("BoxParser", "SampleEntry " + box.type + " box writing not yet implemented, keeping unparsed data in memory for later write");
            box.parseDataAndRewind(stream);
          }
          box.parse(stream);
          this.entries.push(box);
        } else return;
      }
    }
    /** @bundle writing/stsd.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 0;
      this.writeHeader(stream);
      stream.writeUint32(this.entries.length);
      this.size += 4;
      for (let i = 0; i < this.entries.length; i++) {
        this.entries[i].write(stream);
        this.size += this.entries[i].size;
      }
      Log.debug("BoxWriter", "Adjusting box " + this.type + " with new size " + this.size);
      stream.adjustUint32(this.sizePosition, this.size);
    }
  };
  var stszBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleSizeBox";
    }
    static {
      this.fourcc = "stsz";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.sample_sizes = [];
      if (this.version === 0) {
        this.sample_size = stream.readUint32();
        this.sample_count = stream.readUint32();
        for (let i = 0; i < this.sample_count; i++) if (this.sample_size === 0) this.sample_sizes.push(stream.readUint32());
        else this.sample_sizes[i] = this.sample_size;
      }
    }
    /** @bundle writing/stsz.js */
    write(stream) {
      let constant = true;
      this.version = 0;
      this.flags = 0;
      if (this.sample_sizes.length > 0 && this.sample_size === 0) constant = false;
      this.size = 8;
      if (!constant) this.size += 4 * this.sample_sizes.length;
      this.writeHeader(stream);
      stream.writeUint32(this.sample_size);
      stream.writeUint32(this.sample_sizes.length);
      if (!constant) stream.writeUint32Array(this.sample_sizes);
    }
    /** @bundle box-unpack.js */
    unpack(samples) {
      for (let i = 0; i < this.sample_sizes.length; i++) samples[i].size = this.sample_sizes[i];
    }
  };
  var sttsBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TimeToSampleBox";
      this.sample_counts = [];
      this.sample_deltas = [];
    }
    static {
      this.fourcc = "stts";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      this.sample_counts.length = 0;
      this.sample_deltas.length = 0;
      if (this.version === 0) for (let i = 0; i < entry_count; i++) {
        this.sample_counts.push(stream.readUint32());
        let delta = stream.readInt32();
        if (delta < 0) {
          Log.warn("BoxParser", "File uses negative stts sample delta, using value 1 instead, sync may be lost!");
          delta = 1;
        }
        this.sample_deltas.push(delta);
      }
    }
    /** @bundle writing/stts.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 4 + 8 * this.sample_counts.length;
      this.writeHeader(stream);
      stream.writeUint32(this.sample_counts.length);
      for (let i = 0; i < this.sample_counts.length; i++) {
        stream.writeUint32(this.sample_counts[i]);
        stream.writeUint32(this.sample_deltas[i]);
      }
    }
    /** @bundle box-unpack.js */
    unpack(samples) {
      let k = 0;
      for (let i = 0; i < this.sample_counts.length; i++) for (let j = 0; j < this.sample_counts[i]; j++) {
        if (k === 0) samples[k].dts = 0;
        else samples[k].dts = samples[k - 1].dts + this.sample_deltas[i];
        k++;
      }
    }
  };
  var tfdtBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackFragmentBaseMediaDecodeTimeBox";
    }
    static {
      this.fourcc = "tfdt";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 1) this.baseMediaDecodeTime = stream.readUint64();
      else this.baseMediaDecodeTime = stream.readUint32();
    }
    /** @bundle writing/tdft.js */
    write(stream) {
      const useVersion1 = this.baseMediaDecodeTime > MAX_UINT32 || this.version === 1;
      this.version = useVersion1 ? 1 : 0;
      this.size = 4;
      this.size += useVersion1 ? 4 : 0;
      this.flags = 0;
      this.writeHeader(stream);
      if (useVersion1) stream.writeUint64(this.baseMediaDecodeTime);
      else stream.writeUint32(this.baseMediaDecodeTime);
    }
  };
  var tfhdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackFragmentHeaderBox";
    }
    static {
      this.fourcc = "tfhd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      let readBytes = 0;
      this.track_id = stream.readUint32();
      if (this.size - this.hdr_size > readBytes && this.flags & 1) {
        this.base_data_offset = stream.readUint64();
        readBytes += 8;
      } else this.base_data_offset = 0;
      if (this.size - this.hdr_size > readBytes && this.flags & 2) {
        this.default_sample_description_index = stream.readUint32();
        readBytes += 4;
      } else this.default_sample_description_index = 0;
      if (this.size - this.hdr_size > readBytes && this.flags & 8) {
        this.default_sample_duration = stream.readUint32();
        readBytes += 4;
      } else this.default_sample_duration = 0;
      if (this.size - this.hdr_size > readBytes && this.flags & 16) {
        this.default_sample_size = stream.readUint32();
        readBytes += 4;
      } else this.default_sample_size = 0;
      if (this.size - this.hdr_size > readBytes && this.flags & 32) {
        this.default_sample_flags = stream.readUint32();
        readBytes += 4;
      } else this.default_sample_flags = 0;
    }
    /** @bundle writing/tfhd.js */
    write(stream) {
      this.version = 0;
      this.size = 4;
      if (this.flags & 1) this.size += 8;
      if (this.flags & 2) this.size += 4;
      if (this.flags & 8) this.size += 4;
      if (this.flags & 16) this.size += 4;
      if (this.flags & 32) this.size += 4;
      this.writeHeader(stream);
      stream.writeUint32(this.track_id);
      if (this.flags & 1) stream.writeUint64(this.base_data_offset);
      if (this.flags & 2) stream.writeUint32(this.default_sample_description_index);
      if (this.flags & 8) stream.writeUint32(this.default_sample_duration);
      if (this.flags & 16) stream.writeUint32(this.default_sample_size);
      if (this.flags & 32) stream.writeUint32(this.default_sample_flags);
    }
  };
  var tkhdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackHeaderBox";
      this.layer = 0;
      this.alternate_group = 0;
    }
    static {
      this.fourcc = "tkhd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 1) {
        this.creation_time = stream.readUint64();
        this.modification_time = stream.readUint64();
        this.track_id = stream.readUint32();
        stream.readUint32();
        this.duration = stream.readUint64();
      } else {
        this.creation_time = stream.readUint32();
        this.modification_time = stream.readUint32();
        this.track_id = stream.readUint32();
        stream.readUint32();
        this.duration = stream.readUint32();
      }
      stream.readUint32Array(2);
      this.layer = stream.readInt16();
      this.alternate_group = stream.readInt16();
      this.volume = stream.readInt16() >> 8;
      stream.readUint16();
      this.matrix = stream.readInt32Array(9);
      this.width = stream.readUint32();
      this.height = stream.readUint32();
    }
    write(stream) {
      const useVersion1 = this.modification_time > MAX_UINT32 || this.creation_time > MAX_UINT32 || this.duration > MAX_UINT32 || this.version === 1;
      this.version = useVersion1 ? 1 : 0;
      this.size = 80;
      this.size += useVersion1 ? 12 : 0;
      this.flags = this.flags ?? 3;
      this.writeHeader(stream);
      if (useVersion1) {
        stream.writeUint64(this.creation_time);
        stream.writeUint64(this.modification_time);
        stream.writeUint32(this.track_id);
        stream.writeUint32(0);
        stream.writeUint64(this.duration);
      } else {
        stream.writeUint32(this.creation_time);
        stream.writeUint32(this.modification_time);
        stream.writeUint32(this.track_id);
        stream.writeUint32(0);
        stream.writeUint32(this.duration);
      }
      stream.writeUint32Array([0, 0]);
      stream.writeInt16(this.layer);
      stream.writeInt16(this.alternate_group);
      stream.writeInt16(this.volume << 8);
      stream.writeInt16(0);
      stream.writeInt32Array(this.matrix);
      stream.writeUint32(this.width);
      stream.writeUint32(this.height);
    }
    /** @bundle box-print.js */
    print(output) {
      super.printHeader(output);
      output.log(output.indent + "creation_time: " + this.creation_time);
      output.log(output.indent + "modification_time: " + this.modification_time);
      output.log(output.indent + "track_id: " + this.track_id);
      output.log(output.indent + "duration: " + this.duration);
      output.log(output.indent + "volume: " + (this.volume >> 8));
      output.log(output.indent + "matrix: " + this.matrix.join(", "));
      output.log(output.indent + "layer: " + this.layer);
      output.log(output.indent + "alternate_group: " + this.alternate_group);
      output.log(output.indent + "width: " + this.width);
      output.log(output.indent + "height: " + this.height);
    }
  };
  var trexBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackExtendsBox";
    }
    static {
      this.fourcc = "trex";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.track_id = stream.readUint32();
      this.default_sample_description_index = stream.readUint32();
      this.default_sample_duration = stream.readUint32();
      this.default_sample_size = stream.readUint32();
      this.default_sample_flags = stream.readUint32();
    }
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 20;
      this.writeHeader(stream);
      stream.writeUint32(this.track_id);
      stream.writeUint32(this.default_sample_description_index);
      stream.writeUint32(this.default_sample_duration);
      stream.writeUint32(this.default_sample_size);
      stream.writeUint32(this.default_sample_flags);
    }
  };
  var trunBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackRunBox";
      this.sample_duration = [];
      this.sample_size = [];
      this.sample_flags = [];
      this.sample_composition_time_offset = [];
    }
    static {
      this.fourcc = "trun";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      let readBytes = 0;
      this.sample_count = stream.readUint32();
      readBytes += 4;
      if (this.size - this.hdr_size > readBytes && this.flags & 1) {
        this.data_offset = stream.readInt32();
        readBytes += 4;
      } else this.data_offset = 0;
      if (this.size - this.hdr_size > readBytes && this.flags & 4) {
        this.first_sample_flags = stream.readUint32();
        readBytes += 4;
      } else this.first_sample_flags = 0;
      this.sample_duration = [];
      this.sample_size = [];
      this.sample_flags = [];
      this.sample_composition_time_offset = [];
      if (this.size - this.hdr_size > readBytes) for (let i = 0; i < this.sample_count; i++) {
        if (this.flags & 256) this.sample_duration[i] = stream.readUint32();
        if (this.flags & 512) this.sample_size[i] = stream.readUint32();
        if (this.flags & 1024) this.sample_flags[i] = stream.readUint32();
        if (this.flags & 2048) if (this.version === 0) this.sample_composition_time_offset[i] = stream.readUint32();
        else this.sample_composition_time_offset[i] = stream.readInt32();
      }
    }
    /** @bundle writing/trun.js */
    write(stream) {
      this.size = 4;
      if (this.flags & 1) this.size += 4;
      if (this.flags & 4) this.size += 4;
      if (this.flags & 256) this.size += 4 * this.sample_duration.length;
      if (this.flags & 512) this.size += 4 * this.sample_size.length;
      if (this.flags & 1024) this.size += 4 * this.sample_flags.length;
      if (this.flags & 2048) this.size += 4 * this.sample_composition_time_offset.length;
      this.writeHeader(stream);
      stream.writeUint32(this.sample_count);
      if (this.flags & 1) {
        this.data_offset_position = stream.getPosition();
        stream.writeInt32(this.data_offset);
      }
      if (this.flags & 4) stream.writeUint32(this.first_sample_flags);
      for (let i = 0; i < this.sample_count; i++) {
        if (this.flags & 256) stream.writeUint32(this.sample_duration[i]);
        if (this.flags & 512) stream.writeUint32(this.sample_size[i]);
        if (this.flags & 1024) stream.writeUint32(this.sample_flags[i]);
        if (this.flags & 2048) if (this.version === 0) stream.writeUint32(this.sample_composition_time_offset[i]);
        else stream.writeInt32(this.sample_composition_time_offset[i]);
      }
    }
  };
  var urlBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "DataEntryUrlBox";
    }
    static {
      this.fourcc = "url ";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.flags !== 1) this.location = stream.readCString();
    }
    /** @bundle writing/url.js */
    write(stream) {
      this.version = 0;
      if (this.location) {
        this.flags = 0;
        this.size = this.location.length + 1;
      } else {
        this.flags = 1;
        this.size = 0;
      }
      this.writeHeader(stream);
      if (this.location) stream.writeCString(this.location);
    }
  };
  var vmhdBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "VideoMediaHeaderBox";
    }
    static {
      this.fourcc = "vmhd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.graphicsmode = stream.readUint16();
      this.opcolor = stream.readUint16Array(3);
    }
    /** @bundle writing/vmhd.js */
    write(stream) {
      this.version = 0;
      this.size = 8;
      this.writeHeader(stream);
      stream.writeUint16(this.graphicsmode);
      stream.writeUint16Array(this.opcolor);
    }
  };
  var SampleGroupInfo = class {
    constructor(grouping_type, grouping_type_parameter, sbgp) {
      this.grouping_type = grouping_type;
      this.grouping_type_parameter = grouping_type_parameter;
      this.sbgp = sbgp;
      this.last_sample_in_run = -1;
      this.entry_index = -1;
    }
  };
  var ISOFile = class ISOFile2 {
    constructor(stream, discardMdatData = true) {
      this.boxes = [];
      this.mdats = [];
      this.moofs = [];
      this.isProgressive = false;
      this.moovStartFound = false;
      this.moovStartSent = false;
      this.readySent = false;
      this.sampleListBuilt = false;
      this.fragmentedTracks = [];
      this.extractedTracks = [];
      this.isFragmentationInitialized = false;
      this.sampleProcessingStarted = false;
      this.nextMoofNumber = 0;
      this.itemListBuilt = false;
      this.sidxSent = false;
      this.items = [];
      this.entity_groups = [];
      this.itemsDataSize = 0;
      this.lastMoofIndex = 0;
      this.samplesDataSize = 0;
      this.lastBoxStartPosition = 0;
      this.nextParsePosition = 0;
      this.discardMdatData = true;
      this.discardMdatData = discardMdatData;
      if (stream) {
        this.stream = stream;
        this.parse();
      } else this.stream = new MultiBufferStream();
      this.stream.isofile = this;
    }
    setSegmentOptions(id, user, opts) {
      const { sizePerSegment = Number.MAX_SAFE_INTEGER, rapAlignement = true, normalizeAudioSampleEntriesForMSE = true } = opts;
      let nbSamples = opts.nbSamples ?? opts.nbSamplesPerFragment ?? 1e3;
      const nbSamplesPerFragment = opts.nbSamplesPerFragment ?? nbSamples;
      if (nbSamples <= 0 || nbSamplesPerFragment <= 0 || sizePerSegment <= 0) {
        Log.error("ISOFile", `Invalid segment options: nbSamples=${nbSamples}, nbSamplesPerFragment=${nbSamplesPerFragment}, sizePerSegment=${sizePerSegment}`);
        return;
      }
      if (nbSamples < nbSamplesPerFragment) {
        Log.warn("ISOFile", `nbSamples (${nbSamples}) is less than nbSamplesPerFragment (${nbSamplesPerFragment}), setting nbSamples to nbSamplesPerFragment`);
        nbSamples = nbSamplesPerFragment;
      }
      if (this.fragmentedTracks.some((track) => track.nb_samples !== nbSamples)) {
        Log.error("ISOFile", `Cannot set segment options for track ${id}: nbSamples (${nbSamples}) does not match existing tracks`);
        return;
      }
      const trak = this.getTrackById(id);
      if (trak) {
        const fragTrack = {
          id,
          user,
          trak,
          segmentStream: void 0,
          nb_samples: nbSamples,
          nb_samples_per_fragment: nbSamplesPerFragment,
          size_per_segment: sizePerSegment,
          rapAlignement,
          normalizeAudioSampleEntriesForMSE,
          state: {
            lastFragmentSampleNumber: 0,
            lastSegmentSampleNumber: 0,
            accumulatedSize: 0
          }
        };
        this.fragmentedTracks.push(fragTrack);
        trak.nextSample = 0;
      }
      if (this.discardMdatData) Log.warn("ISOFile", "Segmentation options set but discardMdatData is true, samples will not be segmented");
    }
    unsetSegmentOptions(id) {
      let index = -1;
      for (let i = 0; i < this.fragmentedTracks.length; i++) if (this.fragmentedTracks[i].id === id) index = i;
      if (index > -1) this.fragmentedTracks.splice(index, 1);
    }
    setExtractionOptions(id, user, { nbSamples: nb_samples = 1e3 } = {}) {
      const trak = this.getTrackById(id);
      if (trak) {
        this.extractedTracks.push({
          id,
          user,
          trak,
          nb_samples,
          samples: []
        });
        trak.nextSample = 0;
      }
      if (this.discardMdatData) Log.warn("ISOFile", "Extraction options set but discardMdatData is true, samples will not be extracted");
    }
    unsetExtractionOptions(id) {
      let index = -1;
      for (let i = 0; i < this.extractedTracks.length; i++) if (this.extractedTracks[i].id === id) index = i;
      if (index > -1) this.extractedTracks.splice(index, 1);
    }
    parse() {
      const parseBoxHeadersOnly = false;
      if (this.restoreParsePosition) {
        if (!this.restoreParsePosition()) return;
      }
      while (true) if (this.hasIncompleteMdat && this.hasIncompleteMdat()) if (this.processIncompleteMdat()) continue;
      else return;
      else {
        if (this.saveParsePosition) this.saveParsePosition();
        const ret = parseOneBox(this.stream, parseBoxHeadersOnly);
        if (ret.code === 0) if (this.processIncompleteBox) if (this.processIncompleteBox(ret)) continue;
        else return;
        else return;
        else if (ret.code === 1) {
          const box = ret.box;
          this.boxes.push(box);
          if (box.type === "uuid") {
            if (this[box.uuid] !== void 0) Log.warn("ISOFile", "Duplicate Box of uuid: " + box.uuid + ", overriding previous occurrence");
            this[box.uuid] = box;
          } else switch (box.type) {
            case "mdat":
              this.mdats.push(box);
              this.transferMdatData(box);
              break;
            case "moof":
              this.moofs.push(box);
              break;
            case "free":
            case "skip":
              break;
            case "moov":
              this.moovStartFound = true;
              if (this.mdats.length === 0) this.isProgressive = true;
            default:
              if (this[box.type] !== void 0) if (Array.isArray(this[box.type + "s"])) {
                Log.info("ISOFile", `Found multiple boxes of type ${box.type} in ISOFile, adding to array`);
                this[box.type + "s"].push(box);
              } else {
                Log.warn("ISOFile", `Found multiple boxes of type ${box.type} but no array exists. Creating array dynamically.`);
                this[box.type + "s"] = [this[box.type], box];
              }
              else {
                this[box.type] = box;
                if (Array.isArray(this[box.type + "s"])) this[box.type + "s"].push(box);
              }
              break;
          }
          if (this.updateUsedBytes) this.updateUsedBytes(box, ret);
        } else if (ret.code === -1) {
          Log.error("ISOFile", `Invalid data found while parsing box of type '${ret.type}' at position ${ret.start}. Aborting parsing.`, this);
          break;
        }
      }
    }
    checkBuffer(ab) {
      if (!ab) throw new Error("Buffer must be defined and non empty");
      if (ab.byteLength === 0) {
        Log.warn("ISOFile", "Ignoring empty buffer (fileStart: " + ab.fileStart + ")");
        this.stream.logBufferLevel();
        return false;
      }
      Log.info("ISOFile", "Processing buffer (fileStart: " + ab.fileStart + ")");
      ab.usedBytes = 0;
      this.stream.insertBuffer(ab);
      this.stream.logBufferLevel();
      if (!this.stream.initialized()) {
        Log.warn("ISOFile", "Not ready to start parsing");
        return false;
      }
      return true;
    }
    /**
    * Processes a new ArrayBuffer (with a fileStart property)
    * Returns the next expected file position, or undefined if not ready to parse
    */
    appendBuffer(ab, last) {
      let nextFileStart;
      if (!this.checkBuffer(ab)) return;
      this.parse();
      if (this.moovStartFound && !this.moovStartSent) {
        this.moovStartSent = true;
        if (this.onMoovStart) this.onMoovStart();
      }
      if (this.moov) {
        if (!this.sampleListBuilt) {
          this.buildSampleLists();
          this.sampleListBuilt = true;
        }
        this.updateSampleLists();
        if (this.onReady && !this.readySent) {
          this.readySent = true;
          this.onReady(this.getInfo());
        }
        this.processSamples(last);
        if (this.nextSeekPosition) {
          nextFileStart = this.nextSeekPosition;
          this.nextSeekPosition = void 0;
        } else nextFileStart = this.nextParsePosition;
        if (this.stream.getEndFilePositionAfter) nextFileStart = this.stream.getEndFilePositionAfter(nextFileStart);
      } else if (this.nextParsePosition) nextFileStart = this.nextParsePosition;
      else nextFileStart = 0;
      if (this.sidx) {
        if (this.onSidx && !this.sidxSent) {
          this.onSidx(this.sidx);
          this.sidxSent = true;
        }
      }
      if (this.meta) {
        if (this.flattenItemInfo && !this.itemListBuilt) {
          this.flattenItemInfo();
          this.itemListBuilt = true;
        }
        if (this.processItems) this.processItems(this.onItem);
      }
      if (this.stream.cleanBuffers) {
        Log.info("ISOFile", "Done processing buffer (fileStart: " + ab.fileStart + ") - next buffer to fetch should have a fileStart position of " + nextFileStart);
        this.stream.logBufferLevel();
        this.stream.cleanBuffers();
        this.stream.logBufferLevel(true);
        Log.info("ISOFile", "Sample data size in memory: " + this.getAllocatedSampleDataSize());
      }
      return nextFileStart;
    }
    getFragmentDuration() {
      const mvex = this.getBox("mvex");
      if (!mvex) return;
      if (mvex.mehd) return {
        num: mvex.mehd.fragment_duration,
        den: this.moov.mvhd.timescale
      };
      const traks = this.getBoxes("trak", false);
      let maximum = {
        num: 0,
        den: 1
      };
      for (const trak of traks) {
        const duration = trak.samples_duration;
        const timescale = trak.mdia.mdhd.timescale;
        if (duration && timescale) {
          if (duration / timescale > maximum.num / maximum.den) maximum = {
            num: duration,
            den: timescale
          };
        }
      }
      return maximum;
    }
    getInfo() {
      if (!this.moov) return {
        hasMoov: false,
        mime: ""
      };
      const _1904 = (/* @__PURE__ */ new Date("1904-01-01T00:00:00Z")).getTime();
      const isFragmented = this.getBox("mvex") !== void 0;
      const movie = {
        hasMoov: true,
        duration: this.moov.mvhd.duration,
        timescale: this.moov.mvhd.timescale,
        isFragmented,
        fragment_duration: this.getFragmentDuration(),
        isProgressive: this.isProgressive,
        hasIOD: this.moov.iods !== void 0,
        brands: [this.ftyp.major_brand].concat(this.ftyp.compatible_brands),
        created: new Date(_1904 + this.moov.mvhd.creation_time * 1e3),
        modified: new Date(_1904 + this.moov.mvhd.modification_time * 1e3),
        tracks: [],
        audioTracks: [],
        videoTracks: [],
        subtitleTracks: [],
        metadataTracks: [],
        hintTracks: [],
        otherTracks: [],
        mime: ""
      };
      for (let i = 0; i < this.moov.traks.length; i++) {
        const trak = this.moov.traks[i];
        const sample_desc = trak.mdia.minf.stbl.stsd.entries[0];
        const size = trak.samples_size;
        const track_timescale = trak.mdia.mdhd.timescale;
        const samples_duration = trak.samples_duration;
        const track = {
          samples_duration,
          bitrate: size * 8 * track_timescale / samples_duration,
          size,
          timescale: track_timescale,
          alternate_group: trak.tkhd.alternate_group,
          codec: sample_desc.getCodec(),
          created: new Date(_1904 + trak.tkhd.creation_time * 1e3),
          cts_shift: trak.mdia.minf.stbl.cslg,
          duration: trak.mdia.mdhd.duration,
          id: trak.tkhd.track_id,
          kind: trak.udta && trak.udta.kinds.length ? trak.udta.kinds[0] : {
            schemeURI: "",
            value: ""
          },
          language: trak.mdia.elng ? trak.mdia.elng.extended_language : trak.mdia.mdhd.languageString,
          layer: trak.tkhd.layer,
          matrix: trak.tkhd.matrix,
          modified: new Date(_1904 + trak.tkhd.modification_time * 1e3),
          movie_duration: trak.tkhd.duration,
          movie_timescale: movie.timescale,
          name: trak.mdia.hdlr.name,
          nb_samples: trak.samples.length,
          references: [],
          track_height: trak.tkhd.height / 65536,
          track_width: trak.tkhd.width / 65536,
          volume: trak.tkhd.volume
        };
        movie.tracks.push(track);
        if (trak.tref) for (let j = 0; j < trak.tref.references.length; j++) track.references.push({
          type: trak.tref.references[j].type,
          track_ids: trak.tref.references[j].track_ids
        });
        if (trak.edts !== void 0 && trak.edts.elst !== void 0) track.edits = trak.edts.elst.entries;
        if (sample_desc instanceof AudioSampleEntry) {
          track.type = "audio";
          movie.audioTracks.push(track);
          track.audio = {
            sample_rate: sample_desc.getSampleRate(),
            channel_count: sample_desc.getChannelCount(),
            sample_size: sample_desc.getSampleSize()
          };
        } else if (sample_desc instanceof VisualSampleEntry) {
          track.type = "video";
          movie.videoTracks.push(track);
          track.video = {
            width: sample_desc.getWidth(),
            height: sample_desc.getHeight()
          };
        } else if (sample_desc instanceof SubtitleSampleEntry) {
          track.type = "subtitles";
          movie.subtitleTracks.push(track);
        } else if (sample_desc instanceof HintSampleEntry) {
          track.type = "metadata";
          movie.hintTracks.push(track);
        } else if (sample_desc instanceof MetadataSampleEntry) {
          track.type = "metadata";
          movie.metadataTracks.push(track);
        } else {
          track.type = "metadata";
          movie.otherTracks.push(track);
        }
      }
      if (movie.videoTracks && movie.videoTracks.length > 0) movie.mime += 'video/mp4; codecs="';
      else if (movie.audioTracks && movie.audioTracks.length > 0) movie.mime += 'audio/mp4; codecs="';
      else movie.mime += 'application/mp4; codecs="';
      for (let i = 0; i < movie.tracks.length; i++) {
        if (i !== 0) movie.mime += ",";
        movie.mime += movie.tracks[i].codec;
      }
      movie.mime += '"; profiles="';
      movie.mime += this.ftyp.compatible_brands.join();
      movie.mime += '"';
      return movie;
    }
    setNextSeekPositionFromSample(sample) {
      if (!sample) return;
      if (this.nextSeekPosition) this.nextSeekPosition = Math.min(sample.offset + sample.alreadyRead, this.nextSeekPosition);
      else this.nextSeekPosition = sample.offset + sample.alreadyRead;
    }
    processSamples(last) {
      if (!this.sampleProcessingStarted) return;
      if (this.isFragmentationInitialized && this.onSegment !== void 0) {
        const consumedTracks = /* @__PURE__ */ new Set();
        while (consumedTracks.size < this.fragmentedTracks.length && this.fragmentedTracks.some((track) => track.trak.nextSample < track.trak.samples.length) && this.sampleProcessingStarted) for (const fragTrak of this.fragmentedTracks) {
          const trak = fragTrak.trak;
          if (!consumedTracks.has(fragTrak.id)) {
            const sample = trak.nextSample < trak.samples.length ? this.getSample(trak, trak.nextSample) : void 0;
            if (!sample) {
              this.setNextSeekPositionFromSample(trak.samples[trak.nextSample]);
              consumedTracks.add(fragTrak.id);
              continue;
            }
            fragTrak.state.accumulatedSize += sample.size;
            const sampleNum = trak.nextSample + 1;
            const isFragmentOverdue = sampleNum - fragTrak.state.lastFragmentSampleNumber > fragTrak.nb_samples_per_fragment;
            const isSegmentOverdue = sampleNum - fragTrak.state.lastSegmentSampleNumber > fragTrak.nb_samples;
            let isFragmentBoundary = isFragmentOverdue || sampleNum % fragTrak.nb_samples_per_fragment === 0;
            let isSegmentBoundary = isSegmentOverdue || sampleNum % fragTrak.nb_samples === 0;
            let isSizeBoundary = fragTrak.state.accumulatedSize >= fragTrak.size_per_segment;
            const isRAP = !fragTrak.rapAlignement || sample.is_sync;
            const isFlush = last || trak.nextSample + 1 >= trak.samples.length;
            if (isFlush && !isRAP) Log.warn("ISOFile", "Flushing track #" + fragTrak.id + " at sample #" + trak.nextSample + " which is not a RAP, this may lead to playback issues");
            isFragmentBoundary = isFragmentBoundary && isRAP;
            isSegmentBoundary = isSegmentBoundary && isRAP;
            isSizeBoundary = isSizeBoundary && isRAP;
            if (isFragmentBoundary || isSizeBoundary || isFlush) {
              if (isFragmentOverdue) Log.warn("ISOFile", "Fragment on track #" + fragTrak.id + " is overdue, creating it with samples [" + fragTrak.state.lastFragmentSampleNumber + ", " + trak.nextSample + "]");
              else Log.debug("ISOFile", "Creating media fragment on track #" + fragTrak.id + " for samples [" + fragTrak.state.lastFragmentSampleNumber + ", " + trak.nextSample + "]");
              const result = this.createFragment(fragTrak.id, fragTrak.state.lastFragmentSampleNumber, trak.nextSample, fragTrak.segmentStream);
              if (result) {
                fragTrak.segmentStream = result;
                fragTrak.state.lastFragmentSampleNumber = trak.nextSample + 1;
              } else {
                consumedTracks.add(fragTrak.id);
                continue;
              }
            }
            if (isSegmentBoundary || isSizeBoundary || isFlush) {
              if (isSegmentOverdue) Log.warn("ISOFile", "Segment on track #" + fragTrak.id + " is overdue, sending it with samples [" + Math.max(0, trak.nextSample - fragTrak.nb_samples) + ", " + (trak.nextSample - 1) + "]");
              else Log.info("ISOFile", "Sending fragmented data on track #" + fragTrak.id + " for samples [" + Math.max(0, trak.nextSample - fragTrak.nb_samples) + ", " + (trak.nextSample - 1) + "]");
              Log.info("ISOFile", "Sample data size in memory: " + this.getAllocatedSampleDataSize());
              if (this.onSegment) this.onSegment(fragTrak.id, fragTrak.user, fragTrak.segmentStream.buffer, trak.nextSample + 1, last || trak.nextSample + 1 >= trak.samples.length);
              fragTrak.segmentStream = void 0;
              fragTrak.state.accumulatedSize = 0;
              fragTrak.state.lastSegmentSampleNumber = trak.nextSample + 1;
            }
            trak.nextSample++;
          }
        }
      }
      if (this.onSamples !== void 0) for (let i = 0; i < this.extractedTracks.length; i++) {
        const extractTrak = this.extractedTracks[i];
        const trak = extractTrak.trak;
        while (trak.nextSample < trak.samples.length && this.sampleProcessingStarted) {
          Log.debug("ISOFile", "Exporting on track #" + extractTrak.id + " sample #" + trak.nextSample);
          const sample = this.getSample(trak, trak.nextSample);
          if (sample) {
            trak.nextSample++;
            extractTrak.samples.push(sample);
          } else {
            this.setNextSeekPositionFromSample(trak.samples[trak.nextSample]);
            break;
          }
          if (trak.nextSample % extractTrak.nb_samples === 0 || trak.nextSample >= trak.samples.length) {
            Log.debug("ISOFile", "Sending samples on track #" + extractTrak.id + " for sample " + trak.nextSample);
            if (this.onSamples) this.onSamples(extractTrak.id, extractTrak.user, extractTrak.samples);
            extractTrak.samples = [];
            if (extractTrak !== this.extractedTracks[i]) break;
          }
        }
      }
    }
    getBox(type) {
      const result = this.getBoxes(type, true);
      return result.length ? result[0] : void 0;
    }
    getBoxes(type, returnEarly) {
      const result = [];
      const sweep = (root) => {
        if (root instanceof Box && root.type && root.type === type) result.push(root);
        const inner = [];
        if (root["boxes"]) inner.push(...root.boxes);
        if (root["entries"]) inner.push(...root["entries"]);
        if (root["item_infos"]) inner.push(...root["item_infos"]);
        if (root["references"]) inner.push(...root["references"]);
        for (const box of inner) {
          if (result.length && returnEarly) return;
          sweep(box);
        }
      };
      sweep(this);
      return result;
    }
    getTrackSamplesInfo(track_id) {
      const track = this.getTrackById(track_id);
      if (track) return track.samples;
    }
    getTrackSample(track_id, number) {
      const track = this.getTrackById(track_id);
      return this.getSample(track, number);
    }
    releaseUsedSamples(id, sampleNum) {
      let size = 0;
      const trak = this.getTrackById(id);
      if (!trak.lastValidSample) trak.lastValidSample = 0;
      for (let i = trak.lastValidSample; i < sampleNum; i++) size += this.releaseSample(trak, i);
      Log.info("ISOFile", "Track #" + id + " released samples up to " + sampleNum + " (released size: " + size + ", remaining: " + this.samplesDataSize + ")");
      trak.lastValidSample = sampleNum;
    }
    start() {
      this.sampleProcessingStarted = true;
      this.processSamples(false);
    }
    stop() {
      this.sampleProcessingStarted = false;
    }
    flush() {
      Log.info("ISOFile", "Flushing remaining samples");
      this.updateSampleLists();
      this.processSamples(true);
      this.stream.cleanBuffers();
      this.stream.logBufferLevel(true);
    }
    seekTrack(time, useRap, trak) {
      let rap_seek_sample_num = 0;
      let seek_sample_num = 0;
      let timescale;
      if (trak.samples.length === 0) {
        Log.info("ISOFile", "No sample in track, cannot seek! Using time " + Log.getDurationString(0, 1) + " and offset: 0");
        return {
          offset: 0,
          time: 0
        };
      }
      for (let j = 0; j < trak.samples.length; j++) {
        const sample = trak.samples[j];
        if (j === 0) {
          seek_sample_num = 0;
          timescale = sample.timescale;
        } else if (sample.cts > time * sample.timescale) {
          seek_sample_num = j - 1;
          break;
        }
        if (useRap && sample.is_sync) rap_seek_sample_num = j;
      }
      if (useRap) seek_sample_num = rap_seek_sample_num;
      time = trak.samples[seek_sample_num].cts;
      trak.nextSample = seek_sample_num;
      this.resetFragmentedTrackStateAfterSeek(trak, seek_sample_num);
      this.resetExtractedTrackStateAfterSeek(trak);
      while (trak.samples[seek_sample_num].alreadyRead === trak.samples[seek_sample_num].size) {
        if (!trak.samples[seek_sample_num + 1]) break;
        seek_sample_num++;
      }
      const seek_offset = trak.samples[seek_sample_num].offset + trak.samples[seek_sample_num].alreadyRead;
      Log.info("ISOFile", "Seeking to " + (useRap ? "RAP" : "") + " sample #" + trak.nextSample + " on track " + trak.tkhd.track_id + ", time " + Log.getDurationString(time, timescale) + " and offset: " + seek_offset);
      return {
        offset: seek_offset,
        time: time / timescale
      };
    }
    resetFragmentedTrackStateAfterSeek(trak, seekSampleNumber) {
      const fragTrack = this.fragmentedTracks.find((t) => t.trak === trak);
      if (!fragTrack) return;
      fragTrack.state.lastFragmentSampleNumber = seekSampleNumber;
      fragTrack.state.lastSegmentSampleNumber = seekSampleNumber;
      fragTrack.state.accumulatedSize = 0;
      fragTrack.segmentStream = void 0;
    }
    resetExtractedTrackStateAfterSeek(trak) {
      const extractTrack2 = this.extractedTracks.find((t) => t.trak === trak);
      if (!extractTrack2) return;
      extractTrack2.samples = [];
    }
    getTrackDuration(trak) {
      if (!trak.samples) return Infinity;
      const sample = trak.samples[trak.samples.length - 1];
      return (sample.cts + sample.duration) / sample.timescale;
    }
    seek(time, useRap) {
      const moov = this.moov;
      let seek_info = {
        offset: Infinity,
        time: Infinity
      };
      if (!this.moov) throw new Error("Cannot seek: moov not received!");
      else {
        for (let i = 0; i < moov.traks.length; i++) {
          const trak = moov.traks[i];
          if (time > this.getTrackDuration(trak)) continue;
          const trak_seek_info = this.seekTrack(time, useRap, trak);
          if (trak_seek_info.offset < seek_info.offset) seek_info.offset = trak_seek_info.offset;
          if (trak_seek_info.time < seek_info.time) seek_info.time = trak_seek_info.time;
        }
        Log.info("ISOFile", "Seeking at time " + Log.getDurationString(seek_info.time, 1) + " needs a buffer with a fileStart position of " + seek_info.offset);
        if (seek_info.offset === Infinity) seek_info = {
          offset: this.nextParsePosition,
          time: 0
        };
        else seek_info.offset = this.stream.getEndFilePositionAfter(seek_info.offset);
        Log.info("ISOFile", "Adjusted seek position (after checking data already in buffer): " + seek_info.offset);
        return seek_info;
      }
    }
    equal(b) {
      let box_index = 0;
      while (box_index < this.boxes.length && box_index < b.boxes.length) {
        const a_box = this.boxes[box_index];
        const b_box = b.boxes[box_index];
        if (!boxEqual(a_box, b_box)) return false;
        box_index++;
      }
      return true;
    }
    /**
    * Rewrite the entire file
    * @bundle isofile-write.js
    */
    write(outstream) {
      for (let i = 0; i < this.boxes.length; i++) this.boxes[i].write(outstream);
    }
    /** @bundle isofile-write.js */
    createFragment(track_id, sampleStart, sampleEnd, existingStream) {
      if (sampleEnd < sampleStart) {
        Log.warn("ISOFile", `Skipping fragment creation on track #${track_id}: invalid sample range [${sampleStart}, ${sampleEnd}]`);
        return existingStream || new DataStream();
      }
      const samples = [];
      for (let i = sampleStart; i <= sampleEnd; i++) {
        const trak = this.getTrackById(track_id);
        const sample = this.getSample(trak, i);
        if (!sample) {
          this.setNextSeekPositionFromSample(trak.samples[i]);
          return;
        }
        samples.push(sample);
      }
      const stream = existingStream || new DataStream();
      const moof = this.createMoof(samples);
      moof.write(stream);
      moof.trafs[0].truns[0].data_offset = moof.size + 8;
      Log.debug("MP4Box", "Adjusting data_offset with new value " + moof.trafs[0].truns[0].data_offset);
      stream.adjustUint32(moof.trafs[0].truns[0].data_offset_position, moof.trafs[0].truns[0].data_offset);
      const mdat = new mdatBox();
      mdat.stream = new MultiBufferStream();
      let offset = 0;
      for (const sample of samples) if (sample.data) {
        const mp4Buffer = MP4BoxBuffer.fromArrayBuffer(sample.data.buffer, offset);
        mdat.stream.insertBuffer(mp4Buffer);
        offset += sample.data.byteLength;
      }
      mdat.write(stream);
      return stream;
    }
    /**
    * Modify the file and create the initialization segment
    * @bundle isofile-write.js
    */
    static writeInitializationSegment(ftyp, moov, total_duration, normalizeAudioSampleEntryTrackIds) {
      Log.debug("ISOFile", "Generating initialization segment");
      const stream = new DataStream();
      ftyp.write(stream);
      const restoreCallbacks = ISOFile2.normalizeAudioSampleEntriesForMSEFragmentedInit(moov.traks, normalizeAudioSampleEntryTrackIds);
      try {
        const mvex = moov.addBox(new mvexBox());
        if (total_duration) {
          const mehd = mvex.addBox(new mehdBox());
          mehd.fragment_duration = total_duration;
        }
        for (let i = 0; i < moov.traks.length; i++) {
          const trex = mvex.addBox(new trexBox());
          trex.track_id = moov.traks[i].tkhd.track_id;
          trex.default_sample_description_index = 1;
          trex.default_sample_duration = moov.traks[i].samples[0]?.duration ?? 0;
          trex.default_sample_size = 0;
          trex.default_sample_flags = 65536;
        }
        moov.write(stream);
      } finally {
        for (let i = restoreCallbacks.length - 1; i >= 0; i--) restoreCallbacks[i]();
      }
      return stream.buffer;
    }
    /** @bundle isofile-write.js */
    save(name) {
      const stream = new DataStream();
      stream.isofile = this;
      this.write(stream);
      return stream.save(name);
    }
    /** @bundle isofile-write.js */
    getBuffer() {
      const stream = new DataStream();
      stream.isofile = this;
      this.write(stream);
      return stream;
    }
    /** @bundle isofile-write.js */
    static normalizeAudioSampleEntriesForMSEFragmentedInit(traks, normalizeAudioSampleEntryTrackIds) {
      const restoreCallbacks = [];
      for (const trak of traks) {
        if (!normalizeAudioSampleEntryTrackIds?.has(trak.tkhd.track_id)) continue;
        for (const sampleEntry of trak.mdia.minf.stbl.stsd?.entries ?? []) {
          if (!(sampleEntry instanceof mp4aSampleEntry)) continue;
          const esds = sampleEntry.wave?.esds;
          if (sampleEntry.esds || !esds) continue;
          const previousEsds = sampleEntry.esds;
          const previousWave = sampleEntry.wave;
          const previousBoxes = sampleEntry.boxes;
          restoreCallbacks.push(() => {
            sampleEntry.esds = previousEsds;
            sampleEntry.wave = previousWave;
            sampleEntry.boxes = previousBoxes;
          });
          const boxesWithoutWave = Array.isArray(sampleEntry.boxes) ? sampleEntry.boxes.filter((box) => box?.type !== "wave" && box?.type !== "esds") : [];
          sampleEntry.esds = esds;
          sampleEntry.boxes = [...boxesWithoutWave, esds];
          sampleEntry.wave = void 0;
        }
      }
      return restoreCallbacks;
    }
    initializeSegmentation(mode) {
      if (!this.onSegment) Log.warn("MP4Box", "No segmentation callback set!");
      if (mode !== void 0 && mode !== "combined" && mode !== "per-track") throw new Error(`Invalid segmentation mode: ${mode}`);
      if (!this.isFragmentationInitialized) {
        this.isFragmentationInitialized = true;
        this.resetTables();
      }
      const tracksToInitialize = [];
      for (const fragmentedTrack of this.fragmentedTracks) {
        const trak = this.getTrackById(fragmentedTrack.id);
        if (!trak) {
          Log.warn("ISOFile", `Track with id ${fragmentedTrack.id} not found, skipping fragmentation initialization`);
          continue;
        }
        tracksToInitialize.push({
          id: fragmentedTrack.id,
          user: fragmentedTrack.user,
          trak
        });
      }
      const fragmentDuration = this.moov?.mvex?.mehd?.fragment_duration;
      const normalizeAudioSampleEntryTrackIds = new Set(this.fragmentedTracks.filter((track) => track.normalizeAudioSampleEntriesForMSE !== false).map((track) => track.id));
      if (mode === "per-track") return tracksToInitialize.map(({ id, user, trak }) => {
        const moov2 = new moovBox();
        moov2.addBox(this.moov.mvhd);
        moov2.addBox(trak);
        return {
          id,
          user,
          buffer: ISOFile2.writeInitializationSegment(this.ftyp, moov2, fragmentDuration, normalizeAudioSampleEntryTrackIds)
        };
      });
      const moov = new moovBox();
      moov.addBox(this.moov.mvhd);
      for (const track of tracksToInitialize) moov.addBox(track.trak);
      return {
        tracks: tracksToInitialize.map(({ id, user }) => ({
          id,
          user
        })),
        buffer: ISOFile2.writeInitializationSegment(this.ftyp, moov, fragmentDuration, normalizeAudioSampleEntryTrackIds)
      };
    }
    /**
    * Resets all sample tables
    * @bundle isofile-sample-processing.js
    */
    resetTables() {
      this.initial_duration = this.moov.mvhd.duration;
      this.moov.mvhd.duration = 0;
      for (let i = 0; i < this.moov.traks.length; i++) {
        const trak = this.moov.traks[i];
        trak.tkhd.duration = 0;
        trak.mdia.mdhd.duration = 0;
        const stco = trak.mdia.minf.stbl.stco || trak.mdia.minf.stbl.co64;
        stco.chunk_offsets = [];
        const stsc = trak.mdia.minf.stbl.stsc;
        stsc.first_chunk = [];
        stsc.samples_per_chunk = [];
        stsc.sample_description_index = [];
        const stsz = trak.mdia.minf.stbl.stsz || trak.mdia.minf.stbl.stz2;
        stsz.sample_sizes = [];
        const stts = trak.mdia.minf.stbl.stts;
        stts.sample_counts = [];
        stts.sample_deltas = [];
        const ctts = trak.mdia.minf.stbl.ctts;
        if (ctts) {
          ctts.sample_counts = [];
          ctts.sample_offsets = [];
        }
        const stss = trak.mdia.minf.stbl.stss;
        const k = trak.mdia.minf.stbl.boxes.indexOf(stss);
        if (k !== -1) trak.mdia.minf.stbl.boxes[k] = void 0;
      }
    }
    /** @bundle isofile-sample-processing.js */
    static initSampleGroups(trak, traf, sbgps, trak_sgpds, traf_sgpds) {
      if (traf) traf.sample_groups_info = [];
      if (!trak.sample_groups_info) trak.sample_groups_info = [];
      for (let k = 0; k < sbgps.length; k++) {
        const sample_group_key = sbgps[k].grouping_type + "/" + sbgps[k].grouping_type_parameter;
        const sample_group_info = new SampleGroupInfo(sbgps[k].grouping_type, sbgps[k].grouping_type_parameter, sbgps[k]);
        if (traf) traf.sample_groups_info[sample_group_key] = sample_group_info;
        if (!trak.sample_groups_info[sample_group_key]) trak.sample_groups_info[sample_group_key] = sample_group_info;
        for (let l = 0; l < trak_sgpds.length; l++) if (trak_sgpds[l].grouping_type === sbgps[k].grouping_type) {
          sample_group_info.description = trak_sgpds[l];
          sample_group_info.description.used = true;
        }
        if (traf_sgpds) {
          for (let l = 0; l < traf_sgpds.length; l++) if (traf_sgpds[l].grouping_type === sbgps[k].grouping_type) {
            sample_group_info.fragment_description = traf_sgpds[l];
            sample_group_info.fragment_description.used = true;
            sample_group_info.is_fragment = true;
          }
        }
      }
      if (!traf) {
        for (let k = 0; k < trak_sgpds.length; k++) if (!trak_sgpds[k].used && trak_sgpds[k].version >= 2) {
          const sample_group_key = trak_sgpds[k].grouping_type + "/0";
          const sample_group_info = new SampleGroupInfo(trak_sgpds[k].grouping_type, 0);
          if (!trak.sample_groups_info[sample_group_key]) trak.sample_groups_info[sample_group_key] = sample_group_info;
        }
      } else if (traf_sgpds) {
        for (let k = 0; k < traf_sgpds.length; k++) if (!traf_sgpds[k].used && traf_sgpds[k].version >= 2) {
          const sample_group_key = traf_sgpds[k].grouping_type + "/0";
          const sample_group_info = new SampleGroupInfo(traf_sgpds[k].grouping_type, 0);
          sample_group_info.is_fragment = true;
          if (!traf.sample_groups_info[sample_group_key]) traf.sample_groups_info[sample_group_key] = sample_group_info;
        }
      }
    }
    /** @bundle isofile-sample-processing.js */
    static setSampleGroupProperties(trak, sample, sample_number, sample_groups_info) {
      sample.sample_groups = [];
      for (const k in sample_groups_info) {
        sample.sample_groups[k] = {
          grouping_type: sample_groups_info[k].grouping_type,
          grouping_type_parameter: sample_groups_info[k].grouping_type_parameter
        };
        if (sample_number >= sample_groups_info[k].last_sample_in_run) {
          if (sample_groups_info[k].last_sample_in_run < 0) sample_groups_info[k].last_sample_in_run = 0;
          sample_groups_info[k].entry_index++;
          if (sample_groups_info[k].entry_index <= sample_groups_info[k].sbgp.entries.length - 1) sample_groups_info[k].last_sample_in_run += sample_groups_info[k].sbgp.entries[sample_groups_info[k].entry_index].sample_count;
        }
        if (sample_groups_info[k].entry_index <= sample_groups_info[k].sbgp.entries.length - 1) sample.sample_groups[k].group_description_index = sample_groups_info[k].sbgp.entries[sample_groups_info[k].entry_index].group_description_index;
        else sample.sample_groups[k].group_description_index = -1;
        if (sample.sample_groups[k].group_description_index !== 0) {
          let description;
          if (sample_groups_info[k].fragment_description) description = sample_groups_info[k].fragment_description;
          else description = sample_groups_info[k].description;
          if (sample.sample_groups[k].group_description_index > 0) {
            let index;
            if (sample.sample_groups[k].group_description_index > 65535) index = (sample.sample_groups[k].group_description_index >> 16) - 1;
            else index = sample.sample_groups[k].group_description_index - 1;
            if (description && index >= 0) sample.sample_groups[k].description = description.entries[index];
          } else if (description && description.version >= 2) {
            if (description.default_group_description_index > 0) sample.sample_groups[k].description = description.entries[description.default_group_description_index - 1];
          }
        }
      }
    }
    /** @bundle isofile-sample-processing.js */
    static process_sdtp(sdtp, sample, number) {
      if (!sample) return;
      if (sdtp) {
        sample.is_leading = sdtp.is_leading[number];
        sample.depends_on = sdtp.sample_depends_on[number];
        sample.is_depended_on = sdtp.sample_is_depended_on[number];
        sample.has_redundancy = sdtp.sample_has_redundancy[number];
      } else {
        sample.is_leading = 0;
        sample.depends_on = 0;
        sample.is_depended_on = 0;
        sample.has_redundancy = 0;
      }
    }
    buildSampleLists() {
      for (let i = 0; i < this.moov.traks.length; i++) this.buildTrakSampleLists(this.moov.traks[i]);
    }
    buildTrakSampleLists(trak) {
      let j;
      let chunk_run_index;
      let chunk_index;
      let last_chunk_in_run;
      let offset_in_chunk;
      let last_sample_in_chunk;
      trak.samples = [];
      trak.samples_duration = 0;
      trak.samples_size = 0;
      const stco = trak.mdia.minf.stbl.stco || trak.mdia.minf.stbl.co64;
      const stsc = trak.mdia.minf.stbl.stsc;
      const stsz = trak.mdia.minf.stbl.stsz || trak.mdia.minf.stbl.stz2;
      const stts = trak.mdia.minf.stbl.stts;
      const ctts = trak.mdia.minf.stbl.ctts;
      const stss = trak.mdia.minf.stbl.stss;
      const stsd = trak.mdia.minf.stbl.stsd;
      const subs = trak.mdia.minf.stbl.subs;
      const stdp = trak.mdia.minf.stbl.stdp;
      const sbgps = trak.mdia.minf.stbl.sbgps;
      const sgpds = trak.mdia.minf.stbl.sgpds;
      let last_sample_in_stts_run = -1;
      let stts_run_index = -1;
      let last_sample_in_ctts_run = -1;
      let ctts_run_index = -1;
      let last_stss_index = 0;
      let subs_entry_index = 0;
      let last_subs_sample_index = 0;
      ISOFile2.initSampleGroups(trak, void 0, sbgps, sgpds);
      if (typeof stsz === "undefined") return;
      for (j = 0; j < stsz.sample_sizes.length; j++) {
        const sample = {
          number: j,
          track_id: trak.tkhd.track_id,
          timescale: trak.mdia.mdhd.timescale,
          alreadyRead: 0,
          size: stsz.sample_sizes[j]
        };
        trak.samples[j] = sample;
        trak.samples_size += sample.size;
        if (j === 0) {
          chunk_index = 1;
          chunk_run_index = 0;
          sample.chunk_index = chunk_index;
          sample.chunk_run_index = chunk_run_index;
          last_sample_in_chunk = stsc.samples_per_chunk[chunk_run_index];
          offset_in_chunk = 0;
          if (chunk_run_index + 1 < stsc.first_chunk.length) last_chunk_in_run = stsc.first_chunk[chunk_run_index + 1] - 1;
          else last_chunk_in_run = Infinity;
        } else if (j < last_sample_in_chunk) {
          sample.chunk_index = chunk_index;
          sample.chunk_run_index = chunk_run_index;
        } else {
          chunk_index++;
          sample.chunk_index = chunk_index;
          offset_in_chunk = 0;
          if (chunk_index <= last_chunk_in_run) {
          } else {
            chunk_run_index++;
            if (chunk_run_index + 1 < stsc.first_chunk.length) last_chunk_in_run = stsc.first_chunk[chunk_run_index + 1] - 1;
            else last_chunk_in_run = Infinity;
          }
          sample.chunk_run_index = chunk_run_index;
          last_sample_in_chunk += stsc.samples_per_chunk[chunk_run_index];
        }
        sample.description_index = stsc.sample_description_index[sample.chunk_run_index] - 1;
        sample.description = stsd.entries[sample.description_index];
        sample.offset = stco.chunk_offsets[sample.chunk_index - 1] + offset_in_chunk;
        offset_in_chunk += sample.size;
        if (j > last_sample_in_stts_run) {
          stts_run_index++;
          if (last_sample_in_stts_run < 0) last_sample_in_stts_run = 0;
          last_sample_in_stts_run += stts.sample_counts[stts_run_index];
        }
        if (j > 0) {
          trak.samples[j - 1].duration = stts.sample_deltas[stts_run_index];
          trak.samples_duration += trak.samples[j - 1].duration;
          sample.dts = trak.samples[j - 1].dts + trak.samples[j - 1].duration;
        } else sample.dts = 0;
        if (ctts) {
          if (j >= last_sample_in_ctts_run) {
            ctts_run_index++;
            if (last_sample_in_ctts_run < 0) last_sample_in_ctts_run = 0;
            last_sample_in_ctts_run += ctts.sample_counts[ctts_run_index];
          }
          sample.cts = trak.samples[j].dts + ctts.sample_offsets[ctts_run_index];
        } else sample.cts = sample.dts;
        if (stss) {
          if (j === stss.sample_numbers[last_stss_index] - 1) {
            sample.is_sync = true;
            last_stss_index++;
          } else {
            sample.is_sync = false;
            sample.degradation_priority = 0;
          }
          if (subs) {
            if (subs.entries[subs_entry_index].sample_delta + last_subs_sample_index === j + 1) {
              sample.subsamples = subs.entries[subs_entry_index].subsamples;
              last_subs_sample_index += subs.entries[subs_entry_index].sample_delta;
              subs_entry_index++;
            }
          }
        } else sample.is_sync = true;
        ISOFile2.process_sdtp(trak.mdia.minf.stbl.sdtp, sample, sample.number);
        if (stdp) sample.degradation_priority = stdp.priority[j];
        else sample.degradation_priority = 0;
        if (subs) {
          if (subs.entries[subs_entry_index].sample_delta + last_subs_sample_index === j) {
            sample.subsamples = subs.entries[subs_entry_index].subsamples;
            last_subs_sample_index += subs.entries[subs_entry_index].sample_delta;
          }
        }
        if (sbgps.length > 0 || sgpds.length > 0) ISOFile2.setSampleGroupProperties(trak, sample, j, trak.sample_groups_info);
      }
      if (j > 0) {
        trak.samples[j - 1].duration = Math.max(trak.mdia.mdhd.duration - trak.samples[j - 1].dts, 0);
        trak.samples_duration += trak.samples[j - 1].duration;
      }
    }
    /**
    * Update sample list when new 'moof' boxes are received
    * @bundle isofile-sample-processing.js
    */
    updateSampleLists() {
      let default_sample_description_index;
      let default_sample_duration;
      let default_sample_size;
      let default_sample_flags;
      let last_run_position;
      if (this.moov === void 0) return;
      while (this.lastMoofIndex < this.moofs.length) {
        const box = this.moofs[this.lastMoofIndex];
        this.lastMoofIndex++;
        if (box.type === "moof") {
          const moof = box;
          for (let i = 0; i < moof.trafs.length; i++) {
            const traf = moof.trafs[i];
            const trak = this.getTrackById(traf.tfhd.track_id);
            const trex = this.getTrexById(traf.tfhd.track_id);
            if (traf.tfhd.flags & 2) default_sample_description_index = traf.tfhd.default_sample_description_index;
            else default_sample_description_index = trex ? trex.default_sample_description_index : 1;
            if (traf.tfhd.flags & 8) default_sample_duration = traf.tfhd.default_sample_duration;
            else default_sample_duration = trex ? trex.default_sample_duration : 0;
            if (traf.tfhd.flags & 16) default_sample_size = traf.tfhd.default_sample_size;
            else default_sample_size = trex ? trex.default_sample_size : 0;
            if (traf.tfhd.flags & 32) default_sample_flags = traf.tfhd.default_sample_flags;
            else default_sample_flags = trex ? trex.default_sample_flags : 0;
            traf.sample_number = 0;
            if (traf.sbgps.length > 0) ISOFile2.initSampleGroups(trak, traf, traf.sbgps, trak.mdia.minf.stbl.sgpds, traf.sgpds);
            for (let j = 0; j < traf.truns.length; j++) {
              const trun = traf.truns[j];
              for (let k = 0; k < trun.sample_count; k++) {
                const description_index = default_sample_description_index - 1;
                let sample_flags = default_sample_flags;
                if (trun.flags & 1024) sample_flags = trun.sample_flags[k];
                else if (k === 0 && trun.flags & 4) sample_flags = trun.first_sample_flags;
                let size = default_sample_size;
                if (trun.flags & 512) size = trun.sample_size[k];
                trak.samples_size += size;
                let duration = default_sample_duration;
                if (trun.flags & 256) duration = trun.sample_duration[k];
                trak.samples_duration += duration;
                let dts;
                if (trak.first_traf_merged || k > 0) dts = trak.samples[trak.samples.length - 1].dts + trak.samples[trak.samples.length - 1].duration;
                else {
                  if (traf.tfdt) dts = traf.tfdt.baseMediaDecodeTime;
                  else dts = 0;
                  trak.first_traf_merged = true;
                }
                let cts = dts;
                if (trun.flags & 2048) cts = dts + trun.sample_composition_time_offset[k];
                const bdop = traf.tfhd.flags & 1 ? true : false;
                const dbim = traf.tfhd.flags & 131072 ? true : false;
                const dop = trun.flags & 1 ? true : false;
                let bdo = 0;
                if (!bdop) if (!dbim) if (j === 0) bdo = moof.start;
                else bdo = last_run_position;
                else bdo = moof.start;
                else bdo = traf.tfhd.base_data_offset;
                let offset;
                if (j === 0 && k === 0) if (dop) offset = bdo + trun.data_offset;
                else offset = bdo;
                else offset = last_run_position;
                last_run_position = offset + size;
                const number_in_traf = traf.sample_number;
                traf.sample_number++;
                const sample = {
                  cts,
                  description_index,
                  description: trak.mdia.minf.stbl.stsd.entries[description_index],
                  dts,
                  duration,
                  moof_number: this.lastMoofIndex,
                  number_in_traf,
                  number: trak.samples.length,
                  offset,
                  size,
                  timescale: trak.mdia.mdhd.timescale,
                  track_id: trak.tkhd.track_id,
                  is_sync: sample_flags >> 16 & 1 ? false : true,
                  is_leading: sample_flags >> 26 & 3,
                  depends_on: sample_flags >> 24 & 3,
                  is_depended_on: sample_flags >> 22 & 3,
                  has_redundancy: sample_flags >> 20 & 3,
                  degradation_priority: sample_flags & 65535
                };
                traf.first_sample_index = trak.samples.length;
                trak.samples.push(sample);
                if (traf.sbgps.length > 0 || traf.sgpds.length > 0 || trak.mdia.minf.stbl.sbgps.length > 0 || trak.mdia.minf.stbl.sgpds.length > 0) ISOFile2.setSampleGroupProperties(trak, sample, sample.number_in_traf, traf.sample_groups_info);
              }
            }
            if (traf.subs) {
              trak.has_fragment_subsamples = true;
              let sample_index = traf.first_sample_index;
              for (let j = 0; j < traf.subs.entries.length; j++) {
                sample_index += traf.subs.entries[j].sample_delta;
                const sample = trak.samples[sample_index - 1];
                sample.subsamples = traf.subs.entries[j].subsamples;
              }
            }
          }
        }
      }
    }
    /**
    * Try to get sample data for a given sample:
    * returns null if not found
    * returns the same sample if already requested
    *
    * @bundle isofile-sample-processing.js
    */
    getSample(trak, sampleNum) {
      const sample = trak.samples[sampleNum];
      if (!this.moov) return;
      if (!sample.data) {
        sample.data = new Uint8Array(sample.size);
        sample.alreadyRead = 0;
        this.samplesDataSize += sample.size;
        Log.debug("ISOFile", "Allocating sample #" + sampleNum + " on track #" + trak.tkhd.track_id + " of size " + sample.size + " (total: " + this.samplesDataSize + ")");
      } else if (sample.alreadyRead === sample.size) return sample;
      while (true) {
        let stream = this.stream;
        let index = stream.findPosition(true, sample.offset + sample.alreadyRead, false);
        let buffer;
        let fileStart;
        if (index > -1) {
          buffer = stream.buffers[index];
          fileStart = buffer.fileStart;
        } else for (const mdat of this.mdats) {
          if (!mdat.stream) {
            Log.debug("ISOFile", "mdat stream not yet fully read for #" + this.mdats.indexOf(mdat) + " mdat");
            continue;
          }
          index = mdat.stream.findPosition(true, sample.offset + sample.alreadyRead - mdat.start - mdat.hdr_size, false);
          if (index > -1) {
            stream = mdat.stream;
            buffer = mdat.stream.buffers[index];
            fileStart = mdat.start + mdat.hdr_size + buffer.fileStart;
            break;
          }
        }
        if (buffer) {
          const lengthAfterStart = buffer.byteLength - (sample.offset + sample.alreadyRead - fileStart);
          if (sample.size - sample.alreadyRead <= lengthAfterStart) {
            Log.debug("ISOFile", "Getting sample #" + sampleNum + " data (alreadyRead: " + sample.alreadyRead + " offset: " + (sample.offset + sample.alreadyRead - fileStart) + " read size: " + (sample.size - sample.alreadyRead) + " full size: " + sample.size + ")");
            DataStream.memcpy(sample.data.buffer, sample.alreadyRead, buffer, sample.offset + sample.alreadyRead - fileStart, sample.size - sample.alreadyRead);
            buffer.usedBytes += sample.size - sample.alreadyRead;
            stream.logBufferLevel();
            sample.alreadyRead = sample.size;
            return sample;
          } else {
            if (lengthAfterStart === 0) return;
            Log.debug("ISOFile", "Getting sample #" + sampleNum + " partial data (alreadyRead: " + sample.alreadyRead + " offset: " + (sample.offset + sample.alreadyRead - fileStart) + " read size: " + lengthAfterStart + " full size: " + sample.size + ")");
            DataStream.memcpy(sample.data.buffer, sample.alreadyRead, buffer, sample.offset + sample.alreadyRead - fileStart, lengthAfterStart);
            sample.alreadyRead += lengthAfterStart;
            buffer.usedBytes += lengthAfterStart;
            stream.logBufferLevel();
          }
        } else return;
      }
    }
    /**
    * Release the memory used to store the data of the sample
    *
    * @bundle isofile-sample-processing.js
    */
    releaseSample(trak, sampleNum) {
      const sample = trak.samples[sampleNum];
      if (sample.data) {
        this.samplesDataSize -= sample.size;
        sample.data = void 0;
        sample.alreadyRead = 0;
        return sample.size;
      } else return 0;
    }
    /** @bundle isofile-sample-processing.js */
    getAllocatedSampleDataSize() {
      return this.samplesDataSize;
    }
    /**
    * Builds the MIME Type 'codecs' sub-parameters for the whole file
    *
    * @bundle isofile-sample-processing.js
    */
    getCodecs() {
      let codecs = "";
      for (let i = 0; i < this.moov.traks.length; i++) {
        const trak = this.moov.traks[i];
        if (i > 0) codecs += ",";
        codecs += trak.mdia.minf.stbl.stsd.entries[0].getCodec();
      }
      return codecs;
    }
    /**
    * Helper function
    *
    * @bundle isofile-sample-processing.js
    */
    getTrexById(id) {
      if (!this.moov || !this.moov.mvex) return;
      for (let i = 0; i < this.moov.mvex.trexs.length; i++) {
        const trex = this.moov.mvex.trexs[i];
        if (trex.track_id === id) return trex;
      }
    }
    /**
    * Helper function
    *
    * @bundle isofile-sample-processing.js
    */
    getTrackById(id) {
      if (!this.moov) return;
      for (let j = 0; j < this.moov.traks.length; j++) {
        const trak = this.moov.traks[j];
        if (trak.tkhd.track_id === id) return trak;
      }
    }
    /** @bundle isofile-item-processing.js */
    flattenItemInfo() {
      const items = this.items;
      const entity_groups = this.entity_groups;
      const meta = this.meta;
      if (!meta || !meta.hdlr || !meta.iinf) return;
      for (let i = 0; i < meta.iinf.item_infos.length; i++) {
        const id = meta.iinf.item_infos[i].item_ID;
        items[id] = {
          id,
          name: meta.iinf.item_infos[i].item_name,
          ref_to: [],
          content_type: meta.iinf.item_infos[i].content_type,
          content_encoding: meta.iinf.item_infos[i].content_encoding,
          item_uri_type: meta.iinf.item_infos[i].item_uri_type,
          type: meta.iinf.item_infos[i].item_type ? meta.iinf.item_infos[i].item_type : "mime",
          protection: meta.iinf.item_infos[i].item_protection_index > 0 ? meta.ipro.protections[meta.iinf.item_infos[i].item_protection_index - 1] : void 0
        };
      }
      if (meta.grpl) for (let i = 0; i < meta.grpl.boxes.length; i++) {
        const entityGroup = meta.grpl.boxes[i];
        entity_groups[entityGroup.group_id] = {
          id: entityGroup.group_id,
          entity_ids: entityGroup.entity_ids,
          type: entityGroup.type
        };
      }
      if (meta.iloc) for (let i = 0; i < meta.iloc.items.length; i++) {
        const itemloc = meta.iloc.items[i];
        const item = items[itemloc.item_ID];
        if (itemloc.data_reference_index !== 0) {
          Log.warn("Item storage with reference to other files: not supported");
          item.source = meta.dinf.boxes[itemloc.data_reference_index - 1];
        }
        item.extents = [];
        item.size = 0;
        for (let j = 0; j < itemloc.extents.length; j++) {
          item.extents[j] = {
            offset: itemloc.extents[j].extent_offset + itemloc.base_offset,
            length: itemloc.extents[j].extent_length,
            alreadyRead: 0
          };
          if (itemloc.construction_method === 1) item.extents[j].offset += meta.idat.start + meta.idat.hdr_size;
          item.size += item.extents[j].length;
        }
      }
      if (meta.pitm) {
        const id = meta.pitm.item_id;
        if (!items[id]) Log.warn("ISOFile", "Primary item_id #" + id + " does not exist in items");
        else items[id].primary = true;
      }
      if (meta.iref) for (let i = 0; i < meta.iref.references.length; i++) {
        const ref = meta.iref.references[i];
        for (let j = 0; j < ref.references.length; j++) items[ref.from_item_ID].ref_to.push({
          type: ref.type,
          id: ref.references[j]
        });
      }
      if (meta.iprp) for (let k = 0; k < meta.iprp.ipmas.length; k++) {
        const ipma = meta.iprp.ipmas[k];
        for (let i = 0; i < ipma.associations.length; i++) {
          const association = ipma.associations[i];
          const item = items[association.id] ?? entity_groups[association.id];
          if (item) {
            if (item.properties === void 0) item.properties = { boxes: [] };
            for (let j = 0; j < association.props.length; j++) {
              const propEntry = association.props[j];
              if (propEntry.property_index > 0 && propEntry.property_index - 1 < meta.iprp.ipco.boxes.length) {
                const propbox = meta.iprp.ipco.boxes[propEntry.property_index - 1];
                item.properties[propbox.type] = propbox;
                item.properties.boxes.push(propbox);
              }
            }
          }
        }
      }
    }
    /** @bundle isofile-item-processing.js */
    getItem(item_id) {
      if (!this.meta) return;
      const item = this.items[item_id];
      if (!item.data && item.size) {
        item.data = new Uint8Array(item.size);
        item.alreadyRead = 0;
        this.itemsDataSize += item.size;
        Log.debug("ISOFile", "Allocating item #" + item_id + " of size " + item.size + " (total: " + this.itemsDataSize + ")");
      } else if (item.alreadyRead === item.size) return item;
      for (let i = 0; i < item.extents.length; i++) {
        const extent = item.extents[i];
        if (extent.alreadyRead === extent.length) continue;
        else {
          const index = this.stream.findPosition(true, extent.offset + extent.alreadyRead, false);
          if (index > -1) {
            const buffer = this.stream.buffers[index];
            const lengthAfterStart = buffer.byteLength - (extent.offset + extent.alreadyRead - buffer.fileStart);
            if (extent.length - extent.alreadyRead <= lengthAfterStart) {
              Log.debug("ISOFile", "Getting item #" + item_id + " extent #" + i + " data (alreadyRead: " + extent.alreadyRead + " offset: " + (extent.offset + extent.alreadyRead - buffer.fileStart) + " read size: " + (extent.length - extent.alreadyRead) + " full extent size: " + extent.length + " full item size: " + item.size + ")");
              DataStream.memcpy(item.data.buffer, item.alreadyRead, buffer, extent.offset + extent.alreadyRead - buffer.fileStart, extent.length - extent.alreadyRead);
              if (!this.parsingMdat || this.discardMdatData) buffer.usedBytes += extent.length - extent.alreadyRead;
              this.stream.logBufferLevel();
              item.alreadyRead += extent.length - extent.alreadyRead;
              extent.alreadyRead = extent.length;
            } else {
              Log.debug("ISOFile", "Getting item #" + item_id + " extent #" + i + " partial data (alreadyRead: " + extent.alreadyRead + " offset: " + (extent.offset + extent.alreadyRead - buffer.fileStart) + " read size: " + lengthAfterStart + " full extent size: " + extent.length + " full item size: " + item.size + ")");
              DataStream.memcpy(item.data.buffer, item.alreadyRead, buffer, extent.offset + extent.alreadyRead - buffer.fileStart, lengthAfterStart);
              extent.alreadyRead += lengthAfterStart;
              item.alreadyRead += lengthAfterStart;
              if (!this.parsingMdat || this.discardMdatData) buffer.usedBytes += lengthAfterStart;
              this.stream.logBufferLevel();
              return;
            }
          } else return;
        }
      }
      if (item.alreadyRead === item.size) return item;
    }
    /**
    * Release the memory used to store the data of the item
    *
    * @bundle isofile-item-processing.js
    */
    releaseItem(item_id) {
      const item = this.items[item_id];
      if (item.data) {
        this.itemsDataSize -= item.size;
        item.data = void 0;
        item.alreadyRead = 0;
        for (let i = 0; i < item.extents.length; i++) {
          const extent = item.extents[i];
          extent.alreadyRead = 0;
        }
        return item.size;
      } else return 0;
    }
    /** @bundle isofile-item-processing.js */
    processItems(callback) {
      for (const i in this.items) {
        const item = this.items[i];
        this.getItem(item.id);
        if (callback && !item.sent) {
          callback(item);
          item.sent = true;
          item.data = void 0;
        }
      }
    }
    /** @bundle isofile-item-processing.js */
    hasItem(name) {
      for (const i in this.items) {
        const item = this.items[i];
        if (item.name === name) return item.id;
      }
      return -1;
    }
    /** @bundle isofile-item-processing.js */
    getMetaHandler() {
      if (this.meta) return this.meta.hdlr.handler;
    }
    /** @bundle isofile-item-processing.js */
    getPrimaryItem() {
      if (this.meta && this.meta.pitm) return this.getItem(this.meta.pitm.item_id);
    }
    /** @bundle isofile-item-processing.js */
    itemToFragmentedTrackFile({ itemId } = {}) {
      let item;
      if (itemId) item = this.getItem(itemId);
      else item = this.getPrimaryItem();
      if (!item) return;
      const file = new ISOFile2();
      file.discardMdatData = false;
      const trackOptions = {
        type: item.type,
        description_boxes: item.properties.boxes
      };
      if (item.properties.ispe) {
        trackOptions.width = item.properties.ispe.image_width;
        trackOptions.height = item.properties.ispe.image_height;
      }
      const trackId = file.addTrack(trackOptions);
      if (trackId) {
        file.addSample(trackId, item.data);
        return file;
      }
    }
    /** @bundle isofile-advanced-parsing.js */
    processIncompleteBox(ret) {
      if (ret.type === "mdat") {
        const box = new mdatBox(ret.size);
        this.parsingMdat = box;
        this.boxes.push(box);
        this.mdats.push(box);
        box.start = ret.start;
        box.hdr_size = ret.hdr_size;
        box.original_size = ret.original_size;
        this.stream.addUsedBytes(box.hdr_size);
        this.lastBoxStartPosition = box.start + box.size;
        if (this.stream.seek(box.start + box.size, false, this.discardMdatData)) {
          this.transferMdatData();
          this.parsingMdat = void 0;
          return true;
        } else {
          if (!this.moovStartFound) this.nextParsePosition = box.start + box.size;
          else this.nextParsePosition = this.stream.findEndContiguousBuf();
          return false;
        }
      } else {
        if (ret.type === "moov") {
          this.moovStartFound = true;
          if (this.mdats.length === 0) this.isProgressive = true;
        }
        if (this.stream.mergeNextBuffer ? this.stream.mergeNextBuffer() : false) {
          this.nextParsePosition = this.stream.getEndPosition();
          return true;
        } else {
          if (!ret.type) this.nextParsePosition = this.stream.getEndPosition();
          else if (this.moovStartFound) this.nextParsePosition = this.stream.getEndPosition();
          else this.nextParsePosition = this.stream.getPosition() + ret.size;
          return false;
        }
      }
    }
    /** @bundle isofile-advanced-parsing.js */
    hasIncompleteMdat() {
      return this.parsingMdat !== void 0;
    }
    /**
    * Transfer the data of the mdat box to its stream
    * @param mdat the mdat box to use
    */
    transferMdatData(inMdat) {
      const mdat = inMdat ?? this.parsingMdat;
      if (this.discardMdatData) {
        Log.debug("ISOFile", "Discarding 'mdat' data, not transferring it to the mdat box stream");
        return;
      }
      if (!mdat) {
        Log.warn("ISOFile", "Cannot transfer 'mdat' data, no mdat box is being parsed");
        return;
      }
      const startBufferIndex = this.stream.findPosition(true, mdat.start + mdat.hdr_size, false);
      const endBufferIndex = this.stream.findPosition(true, mdat.start + mdat.size, false);
      if (startBufferIndex === -1 || endBufferIndex === -1) {
        Log.warn("ISOFile", "Cannot transfer 'mdat' data, start or end buffer not found");
        return;
      }
      mdat.stream = new MultiBufferStream();
      for (let i = startBufferIndex; i <= endBufferIndex; i++) {
        const buffer = this.stream.buffers[i];
        const startOffset = i === startBufferIndex ? mdat.start + mdat.hdr_size - buffer.fileStart : 0;
        const endOffset = i === endBufferIndex ? mdat.start + mdat.size - buffer.fileStart : buffer.byteLength;
        if (endOffset > startOffset) {
          Log.debug("ISOFile", "Transferring 'mdat' data from buffer #" + i + " (" + startOffset + " to " + endOffset + ")");
          const transferSize = endOffset - startOffset;
          const newBuffer = new MP4BoxBuffer(transferSize);
          const lastPosition = mdat.stream.getAbsoluteEndPosition();
          DataStream.memcpy(newBuffer, 0, buffer, startOffset, transferSize);
          newBuffer.fileStart = lastPosition;
          mdat.stream.insertBuffer(newBuffer);
          buffer.usedBytes += transferSize;
        }
      }
    }
    /** @bundle isofile-advanced-parsing.js */
    processIncompleteMdat() {
      const box = this.parsingMdat;
      if (this.stream.seek(box.start + box.size, false, this.discardMdatData)) {
        Log.debug("ISOFile", "Found 'mdat' end in buffered data");
        this.transferMdatData();
        this.parsingMdat = void 0;
        return true;
      } else {
        this.nextParsePosition = this.stream.findEndContiguousBuf();
        return false;
      }
    }
    /** @bundle isofile-advanced-parsing.js */
    restoreParsePosition() {
      return this.stream.seek(this.lastBoxStartPosition, true, this.discardMdatData);
    }
    /** @bundle isofile-advanced-parsing.js */
    saveParsePosition() {
      this.lastBoxStartPosition = this.stream.getPosition();
    }
    /** @bundle isofile-advanced-parsing.js */
    updateUsedBytes(box, _ret) {
      if (this.stream.addUsedBytes) if (box.type === "mdat") {
        this.stream.addUsedBytes(box.hdr_size);
        if (this.discardMdatData) this.stream.addUsedBytes(box.size - box.hdr_size);
      } else this.stream.addUsedBytes(box.size);
    }
    /** @bundle isofile-advanced-creation.js */
    addBox(box) {
      return Box.prototype.addBox.call(this, box);
    }
    /** @bundle isofile-advanced-creation.js */
    init(options = {}) {
      const ftyp = this.addBox(new ftypBox());
      ftyp.major_brand = options.brands && options.brands[0] || "iso4";
      ftyp.minor_version = 0;
      ftyp.compatible_brands = options.brands || ["iso4"];
      const moov = this.addBox(new moovBox());
      moov.addBox(new mvexBox());
      const mvhd = moov.addBox(new mvhdBox());
      mvhd.timescale = options.timescale || 600;
      mvhd.rate = options.rate || 65536;
      mvhd.creation_time = 0;
      mvhd.modification_time = 0;
      mvhd.duration = options.duration || 0;
      mvhd.volume = options.width ? 0 : 256;
      mvhd.matrix = [
        65536,
        0,
        0,
        0,
        65536,
        0,
        0,
        0,
        1073741824
      ];
      mvhd.next_track_id = 1;
      return this;
    }
    /** @bundle isofile-advanced-creation.js */
    addTrack(_options = {}) {
      if (!this.moov) this.init(_options);
      const options = _options || {};
      options.width = options.width || 320;
      options.height = options.height || 320;
      options.id = options.id || this.moov.mvhd.next_track_id;
      options.type = options.type || "avc1";
      const trak = this.moov.addBox(new trakBox());
      this.moov.mvhd.next_track_id = options.id + 1;
      const tkhd = trak.addBox(new tkhdBox());
      tkhd.flags = 1 | 2 | 4;
      tkhd.creation_time = 0;
      tkhd.modification_time = 0;
      tkhd.track_id = options.id;
      tkhd.duration = options.duration || 0;
      tkhd.layer = options.layer || 0;
      tkhd.alternate_group = 0;
      tkhd.volume = 1;
      tkhd.matrix = [
        65536,
        0,
        0,
        0,
        65536,
        0,
        0,
        0,
        1073741824
      ];
      tkhd.width = options.width << 16;
      tkhd.height = options.height << 16;
      const mdia = trak.addBox(new mdiaBox());
      const mdhd = mdia.addBox(new mdhdBox());
      mdhd.creation_time = 0;
      mdhd.modification_time = 0;
      mdhd.timescale = options.timescale || 1;
      mdhd.duration = options.media_duration || 0;
      mdhd.language = options.language || "und";
      const hdlr = mdia.addBox(new hdlrBox());
      hdlr.handler = options.hdlr || "vide";
      hdlr.name = options.name || "Track created with MP4Box.js";
      const elng = mdia.addBox(new elngBox());
      elng.extended_language = options.language || "fr-FR";
      const minf = mdia.addBox(new minfBox());
      const sampleEntry = BoxRegistry.sampleEntry[options.type];
      if (!sampleEntry) return;
      const sample_description_entry = new sampleEntry();
      sample_description_entry.data_reference_index = 1;
      if (sample_description_entry instanceof VisualSampleEntry) {
        const sde = sample_description_entry;
        const vmhd = minf.addBox(new vmhdBox());
        vmhd.graphicsmode = 0;
        vmhd.opcolor = [
          0,
          0,
          0
        ];
        sde.width = options.width;
        sde.height = options.height;
        sde.horizresolution = 72 << 16;
        sde.vertresolution = 72 << 16;
        sde.frame_count = 1;
        sde.compressorname = options.type + " Compressor";
        sde.depth = 24;
        if (options.avcDecoderConfigRecord) sde.addBox(new avcCBox(options.avcDecoderConfigRecord.byteLength)).parse(new DataStream(options.avcDecoderConfigRecord));
        else if (options.hevcDecoderConfigRecord) sde.addBox(new hvcCBox(options.hevcDecoderConfigRecord.byteLength)).parse(new DataStream(options.hevcDecoderConfigRecord));
      } else if (sample_description_entry instanceof AudioSampleEntry) {
        const sde = sample_description_entry;
        const smhd = minf.addBox(new smhdBox());
        smhd.balance = options.balance || 0;
        sde.channel_count = options.channel_count || 2;
        sde.samplesize = options.samplesize || 16;
        sde.samplerate = options.samplerate || 65536;
      } else if (sample_description_entry instanceof HintSampleEntry) minf.addBox(new hmhdBox());
      else if (sample_description_entry instanceof SubtitleSampleEntry) {
        minf.addBox(new sthdBox());
        if (sample_description_entry instanceof stppSampleEntry) {
          sample_description_entry.namespace = options.namespace || "nonamespace";
          sample_description_entry.schema_location = options.schema_location || "";
          sample_description_entry.auxiliary_mime_types = options.auxiliary_mime_types || "";
        }
      } else if (sample_description_entry instanceof MetadataSampleEntry) minf.addBox(new nmhdBox());
      else if (sample_description_entry instanceof SystemSampleEntry) minf.addBox(new nmhdBox());
      else minf.addBox(new nmhdBox());
      if (options.description) sample_description_entry.addBox.call(sample_description_entry, options.description);
      if (options.description_boxes) options.description_boxes.forEach(function(b) {
        sample_description_entry.addBox.call(sample_description_entry, b);
      });
      const dref = minf.addBox(new dinfBox()).addBox(new drefBox());
      const url = new urlBox();
      url.flags = 1;
      dref.addEntry(url);
      const stbl = minf.addBox(new stblBox());
      stbl.addBox(new stsdBox()).addEntry(sample_description_entry);
      const stts = stbl.addBox(new sttsBox());
      stts.sample_counts = [];
      stts.sample_deltas = [];
      const stsc = stbl.addBox(new stscBox());
      stsc.first_chunk = [];
      stsc.samples_per_chunk = [];
      stsc.sample_description_index = [];
      const stco = stbl.addBox(new stcoBox());
      stco.chunk_offsets = [];
      const stsz = stbl.addBox(new stszBox());
      stsz.sample_sizes = [];
      const trex = this.moov.mvex.addBox(new trexBox());
      trex.track_id = options.id;
      trex.default_sample_description_index = options.default_sample_description_index || 1;
      trex.default_sample_duration = options.default_sample_duration || 0;
      trex.default_sample_size = options.default_sample_size || 0;
      trex.default_sample_flags = options.default_sample_flags || 0;
      this.buildTrakSampleLists(trak);
      return options.id;
    }
    /** @bundle isofile-advanced-creation.js */
    addSample(track_id, data, { sample_description_index, duration = 1, cts = 0, dts = 0, is_sync = false, is_leading = 0, depends_on = 0, is_depended_on = 0, has_redundancy = 0, degradation_priority = 0, subsamples, offset = 0 } = {}) {
      const trak = this.getTrackById(track_id);
      if (trak === void 0) return;
      const descriptionIndex = sample_description_index ? sample_description_index - 1 : 0;
      const sample = {
        number: trak.samples.length,
        track_id: trak.tkhd.track_id,
        timescale: trak.mdia.mdhd.timescale,
        description_index: descriptionIndex,
        description: trak.mdia.minf.stbl.stsd.entries[descriptionIndex],
        data,
        size: data.byteLength,
        alreadyRead: data.byteLength,
        duration,
        cts,
        dts,
        is_sync,
        is_leading,
        depends_on,
        is_depended_on,
        has_redundancy,
        degradation_priority,
        offset,
        subsamples
      };
      trak.samples.push(sample);
      trak.samples_size += sample.size;
      trak.samples_duration += sample.duration;
      if (trak.first_dts === void 0) trak.first_dts = dts;
      this.processSamples();
      const moof = this.addBox(this.createMoof([sample]));
      moof.computeSize();
      moof.trafs[0].truns[0].data_offset = moof.size + 8;
      const mdat = this.addBox(new mdatBox());
      mdat.data = new Uint8Array(data);
      return sample;
    }
    /** @bundle isofile-advanced-creation.js */
    createMoof(samples) {
      if (samples.length === 0) return;
      if (samples.some((s) => s.track_id !== samples[0].track_id)) throw new Error("Cannot create moof for samples from different tracks: " + samples.map((s) => s.track_id).join(", "));
      const trackId = samples[0].track_id;
      const trak = this.getTrackById(trackId);
      if (!trak) throw new Error("Cannot create moof for non-existing track: " + trackId);
      const moof = new moofBox();
      const mfhd = moof.addBox(new mfhdBox());
      mfhd.sequence_number = ++this.nextMoofNumber;
      const traf = moof.addBox(new trafBox());
      const tfhd = traf.addBox(new tfhdBox());
      tfhd.track_id = trackId;
      tfhd.flags = TFHD_FLAG_DEFAULT_BASE_IS_MOOF;
      const tfdt = traf.addBox(new tfdtBox());
      tfdt.baseMediaDecodeTime = samples[0].dts - (trak.first_dts || 0);
      const trun = traf.addBox(new trunBox());
      trun.flags = 1 | 256 | 512 | TRUN_FLAGS_FLAGS | TRUN_FLAGS_CTS_OFFSET;
      trun.data_offset = 0;
      trun.first_sample_flags = 0;
      trun.sample_count = samples.length;
      for (const sample of samples) {
        let sample_flags = 0;
        if (sample.is_sync) sample_flags = 1 << 25;
        else sample_flags = 65536;
        trun.sample_duration.push(sample.duration);
        trun.sample_size.push(sample.size);
        trun.sample_flags.push(sample_flags);
        trun.sample_composition_time_offset.push(sample.cts - sample.dts);
      }
      return moof;
    }
    /** @bundle box-print.js */
    print(output) {
      output.indent = "";
      for (let i = 0; i < this.boxes.length; i++) if (this.boxes[i]) this.boxes[i].print(output);
    }
  };
  function createFile(keepMdatData = false, stream) {
    return new ISOFile(stream, !keepMdatData);
  }
  var emsgBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "EventMessageBox";
    }
    static {
      this.fourcc = "emsg";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 1) {
        this.timescale = stream.readUint32();
        this.presentation_time = stream.readUint64();
        this.event_duration = stream.readUint32();
        this.id = stream.readUint32();
        this.scheme_id_uri = stream.readCString();
        this.value = stream.readCString();
      } else {
        this.scheme_id_uri = stream.readCString();
        this.value = stream.readCString();
        this.timescale = stream.readUint32();
        this.presentation_time_delta = stream.readUint32();
        this.event_duration = stream.readUint32();
        this.id = stream.readUint32();
      }
      let message_size = this.size - this.hdr_size - (16 + (this.scheme_id_uri.length + 1) + (this.value.length + 1));
      if (this.version === 1) message_size -= 4;
      this.message_data = stream.readUint8Array(message_size);
    }
    /** @bundle writing/emsg.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 16 + this.message_data.length + (this.scheme_id_uri.length + 1) + (this.value.length + 1);
      this.writeHeader(stream);
      stream.writeCString(this.scheme_id_uri);
      stream.writeCString(this.value);
      stream.writeUint32(this.timescale);
      stream.writeUint32(this.presentation_time_delta);
      stream.writeUint32(this.event_duration);
      stream.writeUint32(this.id);
      stream.writeUint8Array(this.message_data);
    }
  };
  var ssixBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CompressedSubsegmentIndexBox";
    }
    static {
      this.fourcc = "ssix";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.subsegments = [];
      const subsegment_count = stream.readUint32();
      for (let i = 0; i < subsegment_count; i++) {
        const subsegment = {};
        this.subsegments.push(subsegment);
        subsegment.ranges = [];
        const range_count = stream.readUint32();
        for (let j = 0; j < range_count; j++) {
          const range = {};
          subsegment.ranges.push(range);
          range.level = stream.readUint8();
          range.range_size = stream.readUint24();
        }
      }
    }
  };
  var stypBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SegmentTypeBox";
    }
    static {
      this.fourcc = "styp";
    }
    parse(stream) {
      let toparse = this.size - this.hdr_size;
      this.major_brand = stream.readString(4);
      this.minor_version = stream.readUint32();
      toparse -= 8;
      this.compatible_brands = [];
      let i = 0;
      while (toparse >= 4) {
        this.compatible_brands[i] = stream.readString(4);
        toparse -= 4;
        i++;
      }
    }
    write(stream) {
      this.size = 8 + 4 * this.compatible_brands.length;
      this.writeHeader(stream);
      stream.writeString(this.major_brand, void 0, 4);
      stream.writeUint32(this.minor_version);
      for (let i = 0; i < this.compatible_brands.length; i++) stream.writeString(this.compatible_brands[i], void 0, 4);
    }
  };

  // vendor/mp4box/mp4box.all.mjs
  var descriptor_exports = /* @__PURE__ */ __exportAll({
    Descriptor: () => Descriptor,
    ES_Descriptor: () => ES_Descriptor,
    MPEG4DescriptorParser: () => MPEG4DescriptorParser
  });
  var ES_DescrTag = 3;
  var DecoderConfigDescrTag = 4;
  var DecSpecificInfoTag = 5;
  var SLConfigDescrTag = 6;
  var Descriptor = class Descriptor2 {
    constructor(tag, size) {
      this.tag = tag;
      this.size = size;
      this.descs = [];
    }
    parse(stream) {
      this.data = stream.readUint8Array(this.size);
    }
    findDescriptor(tag) {
      for (let i = 0; i < this.descs.length; i++) if (this.descs[i].tag === tag) return this.descs[i];
    }
    parseOneDescriptor(stream) {
      let size = 0;
      const tag = stream.readUint8();
      let byteRead = stream.readUint8();
      while (byteRead & 128) {
        size = (size << 7) + (byteRead & 127);
        byteRead = stream.readUint8();
      }
      size = (size << 7) + (byteRead & 127);
      Log.debug("Descriptor", "Found " + (descTagToName[tag] || "Descriptor " + tag) + ", size " + size + " at position " + stream.getPosition());
      const desc = descTagToName[tag] ? new DESCRIPTOR_CLASSES[descTagToName[tag]](size) : new Descriptor2(size);
      desc.parse(stream);
      return desc;
    }
    parseRemainingDescriptors(stream) {
      const start2 = stream.getPosition();
      while (stream.getPosition() < start2 + this.size) {
        const desc = this.parseOneDescriptor?.(stream);
        this.descs.push(desc);
      }
    }
  };
  var ES_Descriptor = class extends Descriptor {
    constructor(size) {
      super(ES_DescrTag, size);
    }
    parse(stream) {
      this.ES_ID = stream.readUint16();
      this.flags = stream.readUint8();
      this.size -= 3;
      if (this.flags & 128) {
        this.dependsOn_ES_ID = stream.readUint16();
        this.size -= 2;
      } else this.dependsOn_ES_ID = 0;
      if (this.flags & 64) {
        const l = stream.readUint8();
        this.URL = stream.readString(l);
        this.size -= l + 1;
      } else this.URL = "";
      if (this.flags & 32) {
        this.OCR_ES_ID = stream.readUint16();
        this.size -= 2;
      } else this.OCR_ES_ID = 0;
      this.parseRemainingDescriptors(stream);
    }
    getOTI() {
      const dcd = this.findDescriptor(DecoderConfigDescrTag);
      if (dcd) return dcd.oti;
      else return 0;
    }
    getAudioConfig() {
      const dcd = this.findDescriptor(DecoderConfigDescrTag);
      if (!dcd) return;
      const dsi = dcd.findDescriptor(DecSpecificInfoTag);
      if (dsi && dsi.data) {
        let audioObjectType = (dsi.data[0] & 248) >> 3;
        if (audioObjectType === 31 && dsi.data.length >= 2) audioObjectType = 32 + ((dsi.data[0] & 7) << 3) + ((dsi.data[1] & 224) >> 5);
        return audioObjectType;
      }
    }
  };
  var DecoderConfigDescriptor = class extends Descriptor {
    constructor(size) {
      super(DecoderConfigDescrTag, size);
    }
    parse(stream) {
      this.oti = stream.readUint8();
      this.streamType = stream.readUint8();
      this.upStream = (this.streamType >> 1 & 1) !== 0;
      this.streamType = this.streamType >>> 2;
      this.bufferSize = stream.readUint24();
      this.maxBitrate = stream.readUint32();
      this.avgBitrate = stream.readUint32();
      this.size -= 13;
      this.parseRemainingDescriptors(stream);
    }
  };
  var DecoderSpecificInfo = class extends Descriptor {
    constructor(size) {
      super(DecSpecificInfoTag, size);
    }
  };
  var SLConfigDescriptor = class extends Descriptor {
    constructor(size) {
      super(SLConfigDescrTag, size);
    }
  };
  var DESCRIPTOR_CLASSES = {
    Descriptor,
    ES_Descriptor,
    DecoderConfigDescriptor,
    DecoderSpecificInfo,
    SLConfigDescriptor
  };
  var descTagToName = {
    [ES_DescrTag]: "ES_Descriptor",
    [DecoderConfigDescrTag]: "DecoderConfigDescriptor",
    [DecSpecificInfoTag]: "DecoderSpecificInfo",
    [SLConfigDescrTag]: "SLConfigDescriptor"
  };
  var MPEG4DescriptorParser = class {
    constructor() {
      this.parseOneDescriptor = Descriptor.prototype.parseOneDescriptor;
    }
    getDescriptorName(tag) {
      return descTagToName[tag];
    }
  };
  var a1lxBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "AV1LayeredImageIndexingProperty";
    }
    static {
      this.fourcc = "a1lx";
    }
    parse(stream) {
      const FieldLength = ((stream.readUint8() & 1) + 1) * 16;
      this.layer_size = [];
      for (let i = 0; i < 3; i++) if (FieldLength === 16) this.layer_size[i] = stream.readUint16();
      else this.layer_size[i] = stream.readUint32();
    }
  };
  var a1opBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "OperatingPointSelectorProperty";
    }
    static {
      this.fourcc = "a1op";
    }
    parse(stream) {
      this.op_index = stream.readUint8();
    }
  };
  var auxCBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "AuxiliaryTypeProperty";
    }
    static {
      this.fourcc = "auxC";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.aux_type = stream.readCString();
      const aux_subtype_length = this.size - this.hdr_size - (this.aux_type.length + 1);
      this.aux_subtype = stream.readUint8Array(aux_subtype_length);
    }
  };
  var btrtBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "BitRateBox";
    }
    static {
      this.fourcc = "btrt";
    }
    parse(stream) {
      this.bufferSizeDB = stream.readUint32();
      this.maxBitrate = stream.readUint32();
      this.avgBitrate = stream.readUint32();
    }
  };
  var ccstBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CodingConstraintsBox";
    }
    static {
      this.fourcc = "ccst";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const flags = stream.readUint8();
      this.all_ref_pics_intra = (flags & 128) === 128;
      this.intra_pred_used = (flags & 64) === 64;
      this.max_ref_per_pic = (flags & 63) >> 2;
      stream.readUint24();
    }
  };
  var cdefBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ComponentDefinitionBox";
    }
    static {
      this.fourcc = "cdef";
    }
    parse(stream) {
      this.channel_count = stream.readUint16();
      this.channel_indexes = [];
      this.channel_types = [];
      this.channel_associations = [];
      for (let i = 0; i < this.channel_count; i++) {
        this.channel_indexes.push(stream.readUint16());
        this.channel_types.push(stream.readUint16());
        this.channel_associations.push(stream.readUint16());
      }
    }
  };
  var clapBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CleanApertureBox";
    }
    static {
      this.fourcc = "clap";
    }
    parse(stream) {
      this.cleanApertureWidthN = stream.readUint32();
      this.cleanApertureWidthD = stream.readUint32();
      this.cleanApertureHeightN = stream.readUint32();
      this.cleanApertureHeightD = stream.readUint32();
      this.horizOffN = stream.readUint32();
      this.horizOffD = stream.readUint32();
      this.vertOffN = stream.readUint32();
      this.vertOffD = stream.readUint32();
    }
  };
  var clliBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ContentLightLevelBox";
    }
    static {
      this.fourcc = "clli";
    }
    parse(stream) {
      this.max_content_light_level = stream.readUint16();
      this.max_pic_average_light_level = stream.readUint16();
    }
  };
  var cmexBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CameraExtrinsicMatrixProperty";
    }
    static {
      this.fourcc = "cmex";
    }
    parse(stream) {
      if (this.flags & 1) this.pos_x = stream.readInt32();
      if (this.flags & 2) this.pos_y = stream.readInt32();
      if (this.flags & 4) this.pos_z = stream.readInt32();
      if (this.flags & 8) {
        if (this.version === 0) if (this.flags & 16) {
          this.quat_x = stream.readInt32();
          this.quat_y = stream.readInt32();
          this.quat_z = stream.readInt32();
        } else {
          this.quat_x = stream.readInt16();
          this.quat_y = stream.readInt16();
          this.quat_z = stream.readInt16();
        }
        else if (this.version === 1) {
        }
      }
      if (this.flags & 32) this.id = stream.readUint32();
    }
  };
  var cminBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CameraIntrinsicMatrixProperty";
    }
    static {
      this.fourcc = "cmin";
    }
    parse(stream) {
      this.focal_length_x = stream.readInt32();
      this.principal_point_x = stream.readInt32();
      this.principal_point_y = stream.readInt32();
      if (this.flags & 1) {
        this.focal_length_y = stream.readInt32();
        this.skew_factor = stream.readInt32();
      }
    }
  };
  var cmpCBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CompressionConfigurationBox";
    }
    static {
      this.fourcc = "cmpC";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.compression_type = stream.readString(4);
      this.compressed_unit_type = stream.readUint8();
    }
  };
  var cmpdBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ComponentDefinitionBox";
    }
    static {
      this.fourcc = "cmpd";
    }
    parse(stream) {
      this.component_count = stream.readUint32();
      this.component_types = [];
      this.component_type_urls = [];
      for (let i = 0; i < this.component_count; i++) {
        const component_type = stream.readUint16();
        this.component_types.push(component_type);
        if (component_type >= 32768) this.component_type_urls.push(stream.readCString());
      }
    }
  };
  var co64Box = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ChunkLargeOffsetBox";
    }
    static {
      this.fourcc = "co64";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      this.chunk_offsets = [];
      if (this.version === 0) for (let i = 0; i < entry_count; i++) this.chunk_offsets.push(stream.readUint64());
    }
    /** @bundle writing/co64.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 4 + 8 * this.chunk_offsets.length;
      this.writeHeader(stream);
      stream.writeUint32(this.chunk_offsets.length);
      for (let i = 0; i < this.chunk_offsets.length; i++) stream.writeUint64(this.chunk_offsets[i]);
    }
  };
  var CoLLBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ContentLightLevelBox";
    }
    static {
      this.fourcc = "CoLL";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.maxCLL = stream.readUint16();
      this.maxFALL = stream.readUint16();
    }
  };
  var SphereRegion = class {
    toString() {
      let s = "centre_azimuth: ";
      s += this.centre_azimuth;
      s += " (";
      s += this.centre_azimuth * 2 ** -16;
      s += "°), centre_elevation: ";
      s += this.centre_elevation;
      s += " (";
      s += this.centre_elevation * 2 ** -16;
      s += "°), centre_tilt: ";
      s += this.centre_tilt;
      s += " (";
      s += this.centre_tilt * 2 ** -16;
      s += "°)";
      if (this.range_included_flag) {
        s += ", azimuth_range: ";
        s += this.azimuth_range;
        s += " (";
        s += this.azimuth_range * 2 ** -16;
        s += "°), elevation_range: ";
        s += this.elevation_range;
        s += " (";
        s += this.elevation_range * 2 ** -16;
        s += "°)";
      }
      if (this.interpolate_included_flag) {
        s += ", interpolate: ";
        s += this.interpolate;
      }
      return s;
    }
  };
  var CoverageSphereRegion = class {
    toString() {
      let s = "";
      if (this.view_idc) {
        s += "view_idc: ";
        s += this.view_idc;
        s += ", ";
      }
      s += "sphere_region: {";
      s += this.sphere_region;
      s += "}";
      return s;
    }
  };
  var coviBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CoverageInformationBox";
    }
    static {
      this.fourcc = "covi";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.coverage_shape_type = stream.readUint8();
      const num_regions = stream.readUint8();
      const f = stream.readInt8();
      const view_idc_presence_flag = f & 128;
      if (view_idc_presence_flag) this.default_view_idc = (f & 96) >> 5;
      this.coverage_regions = new Array();
      for (let i = 0; i < num_regions; i++) {
        const region = new CoverageSphereRegion();
        if (view_idc_presence_flag) region.view_idc = stream.readUint8() >> 6;
        region.sphere_region = this.parseSphereRegion(stream, true, true);
        this.coverage_regions.push(region);
      }
    }
    parseSphereRegion(stream, range_included_flag, interpolate_included_flag) {
      const sphere_region = new SphereRegion();
      sphere_region.centre_azimuth = stream.readInt32();
      sphere_region.centre_elevation = stream.readInt32();
      sphere_region.centre_tilt = stream.readInt32();
      sphere_region.range_included_flag = range_included_flag;
      if (range_included_flag) {
        sphere_region.azimuth_range = stream.readUint32();
        sphere_region.elevation_range = stream.readUint32();
      }
      sphere_region.interpolate_included_flag = interpolate_included_flag;
      if (interpolate_included_flag) sphere_region.interpolate = (stream.readUint8() & 128) === 128;
      return sphere_region;
    }
  };
  var cprtBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CopyrightBox";
    }
    static {
      this.fourcc = "cprt";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.parseLanguage(stream);
      this.notice = stream.readCString();
    }
  };
  var cschBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CompatibleSchemeTypeBox";
    }
    static {
      this.fourcc = "csch";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.scheme_type = stream.readString(4);
      this.scheme_version = stream.readUint32();
      if (this.flags & 1) this.scheme_uri = stream.readCString();
    }
  };
  var INT32_MAX = 2147483647;
  var cslgBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CompositionToDecodeBox";
    }
    static {
      this.fourcc = "cslg";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 0) {
        this.compositionToDTSShift = stream.readInt32();
        this.leastDecodeToDisplayDelta = stream.readInt32();
        this.greatestDecodeToDisplayDelta = stream.readInt32();
        this.compositionStartTime = stream.readInt32();
        this.compositionEndTime = stream.readInt32();
      } else if (this.version === 1) {
        this.compositionToDTSShift = stream.readInt64();
        this.leastDecodeToDisplayDelta = stream.readInt64();
        this.greatestDecodeToDisplayDelta = stream.readInt64();
        this.compositionStartTime = stream.readInt64();
        this.compositionEndTime = stream.readInt64();
      }
    }
    /** @bundle writing/cslg.js */
    write(stream) {
      this.version = 0;
      if (this.compositionToDTSShift > INT32_MAX || this.leastDecodeToDisplayDelta > INT32_MAX || this.greatestDecodeToDisplayDelta > INT32_MAX || this.compositionStartTime > INT32_MAX || this.compositionEndTime > INT32_MAX) this.version = 1;
      this.flags = 0;
      if (this.version === 0) {
        this.size = 20;
        this.writeHeader(stream);
        stream.writeInt32(this.compositionToDTSShift);
        stream.writeInt32(this.leastDecodeToDisplayDelta);
        stream.writeInt32(this.greatestDecodeToDisplayDelta);
        stream.writeInt32(this.compositionStartTime);
        stream.writeInt32(this.compositionEndTime);
      } else if (this.version === 1) {
        this.size = 40;
        this.writeHeader(stream);
        stream.writeInt64(this.compositionToDTSShift);
        stream.writeInt64(this.leastDecodeToDisplayDelta);
        stream.writeInt64(this.greatestDecodeToDisplayDelta);
        stream.writeInt64(this.compositionStartTime);
        stream.writeInt64(this.compositionEndTime);
      }
    }
  };
  var cttsBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CompositionOffsetBox";
    }
    static {
      this.fourcc = "ctts";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      this.sample_counts = [];
      this.sample_offsets = [];
      if (this.version === 0) for (let i = 0; i < entry_count; i++) {
        this.sample_counts.push(stream.readUint32());
        const value = stream.readInt32();
        if (value < 0) Log.warn("BoxParser", "ctts box uses negative values without using version 1");
        this.sample_offsets.push(value);
      }
      else if (this.version === 1) for (let i = 0; i < entry_count; i++) {
        this.sample_counts.push(stream.readUint32());
        this.sample_offsets.push(stream.readInt32());
      }
    }
    /** @bundle writing/ctts.js */
    write(stream) {
      this.version = this.sample_offsets.some((offset) => offset < 0) ? 1 : 0;
      this.flags = 0;
      this.size = 4 + 8 * this.sample_counts.length;
      this.writeHeader(stream);
      stream.writeUint32(this.sample_counts.length);
      for (let i = 0; i < this.sample_counts.length; i++) {
        stream.writeUint32(this.sample_counts[i]);
        if (this.version === 1) stream.writeInt32(this.sample_offsets[i]);
        else stream.writeUint32(this.sample_offsets[i]);
      }
    }
    /** @bundle box-unpack.js */
    unpack(samples) {
      let k = 0;
      for (let i = 0; i < this.sample_counts.length; i++) for (let j = 0; j < this.sample_counts[i]; j++) {
        samples[k].pts = samples[k].dts + this.sample_offsets[i];
        k++;
      }
    }
  };
  var dac3Box = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "AC3SpecificBox";
    }
    static {
      this.fourcc = "dac3";
    }
    parse(stream) {
      const tmp_byte1 = stream.readUint8();
      const tmp_byte2 = stream.readUint8();
      const tmp_byte3 = stream.readUint8();
      this.fscod = tmp_byte1 >> 6;
      this.bsid = tmp_byte1 >> 1 & 31;
      this.bsmod = (tmp_byte1 & 1) << 2 | tmp_byte2 >> 6 & 3;
      this.acmod = tmp_byte2 >> 3 & 7;
      this.lfeon = tmp_byte2 >> 2 & 1;
      this.bit_rate_code = tmp_byte2 & 3 | tmp_byte3 >> 5 & 7;
    }
  };
  var dec3Box = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "EC3SpecificBox";
    }
    static {
      this.fourcc = "dec3";
    }
    parse(stream) {
      const tmp_16 = stream.readUint16();
      this.data_rate = tmp_16 >> 3;
      this.num_ind_sub = tmp_16 & 7;
      this.ind_subs = [];
      for (let i = 0; i < this.num_ind_sub + 1; i++) {
        const tmp_byte1 = stream.readUint8();
        const tmp_byte2 = stream.readUint8();
        const tmp_byte3 = stream.readUint8();
        const ind_sub = {
          fscod: tmp_byte1 >> 6,
          bsid: tmp_byte1 >> 1 & 31,
          bsmod: (tmp_byte1 & 1) << 4 | tmp_byte2 >> 4 & 15,
          acmod: tmp_byte2 >> 1 & 7,
          lfeon: tmp_byte2 & 1,
          num_dep_sub: tmp_byte3 >> 1 & 15
        };
        this.ind_subs.push(ind_sub);
        if (ind_sub.num_dep_sub > 0) ind_sub.chan_loc = (tmp_byte3 & 1) << 8 | stream.readUint8();
      }
    }
  };
  var dfLaBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "FLACSpecificBox";
    }
    static {
      this.fourcc = "dfLa";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const BLOCKTYPE_MASK = 127;
      const LASTMETADATABLOCKFLAG_MASK = 128;
      const boxesFound = [];
      const knownBlockTypes = [
        "STREAMINFO",
        "PADDING",
        "APPLICATION",
        "SEEKTABLE",
        "VORBIS_COMMENT",
        "CUESHEET",
        "PICTURE",
        "RESERVED"
      ];
      let flagAndType;
      do {
        flagAndType = stream.readUint8();
        const type = Math.min(flagAndType & BLOCKTYPE_MASK, knownBlockTypes.length - 1);
        if (!type) {
          stream.readUint8Array(13);
          this.samplerate = stream.readUint32() >> 12;
          stream.readUint8Array(20);
        } else stream.readUint8Array(stream.readUint24());
        boxesFound.push(knownBlockTypes[type]);
      } while (flagAndType & LASTMETADATABLOCKFLAG_MASK);
      this.numMetadataBlocks = boxesFound.length + " (" + boxesFound.join(", ") + ")";
    }
  };
  var dimmBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintimmediateBytesSent";
    }
    static {
      this.fourcc = "dimm";
    }
    parse(stream) {
      this.bytessent = stream.readUint64();
    }
  };
  var dmax = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintlongestpacket";
    }
    static {
      this.fourcc = "dmax";
    }
    parse(stream) {
      this.time = stream.readUint32();
    }
  };
  var dmedBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintmediaBytesSent";
    }
    static {
      this.fourcc = "dmed";
    }
    parse(stream) {
      this.bytessent = stream.readUint64();
    }
  };
  var dOpsBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "OpusSpecificBox";
    }
    static {
      this.fourcc = "dOps";
    }
    parse(stream) {
      this.Version = stream.readUint8();
      this.OutputChannelCount = stream.readUint8();
      this.PreSkip = stream.readUint16();
      this.InputSampleRate = stream.readUint32();
      this.OutputGain = stream.readInt16();
      this.ChannelMappingFamily = stream.readUint8();
      if (this.ChannelMappingFamily !== 0) {
        this.StreamCount = stream.readUint8();
        this.CoupledCount = stream.readUint8();
        this.ChannelMapping = [];
        for (let i = 0; i < this.OutputChannelCount; i++) this.ChannelMapping[i] = stream.readUint8();
      }
    }
    write(stream) {
      this.size = 11;
      if (this.ChannelMappingFamily !== 0) this.size += 2 + this.OutputChannelCount;
      this.writeHeader(stream);
      stream.writeUint8(this.Version);
      stream.writeUint8(this.OutputChannelCount);
      stream.writeUint16(this.PreSkip);
      stream.writeUint32(this.InputSampleRate);
      stream.writeInt16(this.OutputGain);
      stream.writeUint8(this.ChannelMappingFamily);
      if (this.ChannelMappingFamily !== 0) {
        stream.writeUint8(this.StreamCount);
        stream.writeUint8(this.CoupledCount);
        for (let i = 0; i < this.OutputChannelCount; i++) stream.writeUint8(this.ChannelMapping[i]);
      }
    }
  };
  var drepBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintrepeatedBytesSent";
    }
    static {
      this.fourcc = "drep";
    }
    parse(stream) {
      this.bytessent = stream.readUint64();
    }
  };
  var elstBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "EditListBox";
    }
    static {
      this.fourcc = "elst";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.entries = [];
      const entry_count = stream.readUint32();
      for (let i = 0; i < entry_count; i++) {
        const entry = {
          segment_duration: this.version === 1 ? stream.readUint64() : stream.readUint32(),
          media_time: this.version === 1 ? stream.readInt64() : stream.readInt32(),
          media_rate_integer: stream.readInt16(),
          media_rate_fraction: stream.readInt16()
        };
        this.entries.push(entry);
      }
    }
    /** @bundle writing/elst.js */
    write(stream) {
      const useVersion1 = this.entries.some((entry) => entry.segment_duration > MAX_UINT32 || entry.media_time > MAX_UINT32) || this.version === 1;
      this.version = useVersion1 ? 1 : 0;
      this.size = 4 + 12 * this.entries.length;
      this.size += useVersion1 ? 8 * this.entries.length : 0;
      this.writeHeader(stream);
      stream.writeUint32(this.entries.length);
      for (let i = 0; i < this.entries.length; i++) {
        const entry = this.entries[i];
        if (useVersion1) {
          stream.writeUint64(entry.segment_duration);
          stream.writeInt64(entry.media_time);
        } else {
          stream.writeUint32(entry.segment_duration);
          stream.writeInt32(entry.media_time);
        }
        stream.writeInt16(entry.media_rate_integer);
        stream.writeInt16(entry.media_rate_fraction);
      }
    }
  };
  var EntityToGroup = class extends FullBox {
    parse(stream) {
      this.parseFullHeader(stream);
      this.group_id = stream.readUint32();
      this.num_entities_in_group = stream.readUint32();
      this.entity_ids = [];
      for (let i = 0; i < this.num_entities_in_group; i++) {
        const entity_id = stream.readUint32();
        this.entity_ids.push(entity_id);
      }
    }
  };
  var aebrBox = class extends EntityToGroup {
    constructor(..._args) {
      super(..._args);
      this.box_name = "Auto exposure bracketing";
    }
    static {
      this.fourcc = "aebr";
    }
  };
  var afbrBox = class extends EntityToGroup {
    constructor(..._args2) {
      super(..._args2);
      this.box_name = "Flash exposure information";
    }
    static {
      this.fourcc = "afbr";
    }
  };
  var albcBox = class extends EntityToGroup {
    constructor(..._args3) {
      super(..._args3);
      this.box_name = "Album collection";
    }
    static {
      this.fourcc = "albc";
    }
  };
  var altrBox = class extends EntityToGroup {
    constructor(..._args4) {
      super(..._args4);
      this.box_name = "Alternative entity";
    }
    static {
      this.fourcc = "altr";
    }
  };
  var brstBox = class extends EntityToGroup {
    constructor(..._args5) {
      super(..._args5);
      this.box_name = "Burst image";
    }
    static {
      this.fourcc = "brst";
    }
  };
  var dobrBox = class extends EntityToGroup {
    constructor(..._args6) {
      super(..._args6);
      this.box_name = "Depth of field bracketing";
    }
    static {
      this.fourcc = "dobr";
    }
  };
  var eqivBox = class extends EntityToGroup {
    constructor(..._args7) {
      super(..._args7);
      this.box_name = "Equivalent entity";
    }
    static {
      this.fourcc = "eqiv";
    }
  };
  var favcBox = class extends EntityToGroup {
    constructor(..._args8) {
      super(..._args8);
      this.box_name = "Favorites collection";
    }
    static {
      this.fourcc = "favc";
    }
  };
  var fobrBox = class extends EntityToGroup {
    constructor(..._args9) {
      super(..._args9);
      this.box_name = "Focus bracketing";
    }
    static {
      this.fourcc = "fobr";
    }
  };
  var iaugBox = class extends EntityToGroup {
    constructor(..._args10) {
      super(..._args10);
      this.box_name = "Image item with an audio track";
    }
    static {
      this.fourcc = "iaug";
    }
  };
  var panoBox = class extends EntityToGroup {
    constructor(..._args11) {
      super(..._args11);
      this.box_name = "Panorama";
    }
    static {
      this.fourcc = "pano";
    }
  };
  var slidBox = class extends EntityToGroup {
    constructor(..._args12) {
      super(..._args12);
      this.box_name = "Slideshow";
    }
    static {
      this.fourcc = "slid";
    }
  };
  var sterBox = class extends EntityToGroup {
    constructor(..._args13) {
      super(..._args13);
      this.box_name = "Stereo";
    }
    static {
      this.fourcc = "ster";
    }
  };
  var tsynBox = class extends EntityToGroup {
    constructor(..._args14) {
      super(..._args14);
      this.box_name = "Time-synchronized capture";
    }
    static {
      this.fourcc = "tsyn";
    }
  };
  var wbbrBox = class extends EntityToGroup {
    constructor(..._args15) {
      super(..._args15);
      this.box_name = "White balance bracketing";
    }
    static {
      this.fourcc = "wbbr";
    }
  };
  var prgrBox = class extends EntityToGroup {
    constructor(..._args16) {
      super(..._args16);
      this.box_name = "Progressive rendering";
    }
    static {
      this.fourcc = "prgr";
    }
  };
  var pymdBox = class extends EntityToGroup {
    constructor(..._args17) {
      super(..._args17);
      this.box_name = "Image pyramid";
    }
    static {
      this.fourcc = "pymd";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.group_id = stream.readUint32();
      this.num_entities_in_group = stream.readUint32();
      this.entity_ids = [];
      for (let i = 0; i < this.num_entities_in_group; i++) {
        const entity_id = stream.readUint32();
        this.entity_ids.push(entity_id);
      }
      this.tile_size_x = stream.readUint16();
      this.tile_size_y = stream.readUint16();
      this.layer_binning = [];
      this.tiles_in_layer_column_minus1 = [];
      this.tiles_in_layer_row_minus1 = [];
      for (let i = 0; i < this.num_entities_in_group; i++) {
        this.layer_binning[i] = stream.readUint16();
        this.tiles_in_layer_row_minus1[i] = stream.readUint16();
        this.tiles_in_layer_column_minus1[i] = stream.readUint16();
      }
    }
  };
  var fielBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "FieldHandlingBox";
    }
    static {
      this.fourcc = "fiel";
    }
    parse(stream) {
      this.fieldCount = stream.readUint8();
      this.fieldOrdering = stream.readUint8();
    }
  };
  var frmaBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "OriginalFormatBox";
    }
    static {
      this.fourcc = "frma";
    }
    parse(stream) {
      this.data_format = stream.readString(4);
    }
  };
  var imirBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ImageMirror";
    }
    static {
      this.fourcc = "imir";
    }
    parse(stream) {
      const tmp = stream.readUint8();
      this.reserved = tmp >> 7;
      this.axis = tmp & 1;
    }
  };
  var ipmaBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ItemPropertyAssociationBox";
    }
    static {
      this.fourcc = "ipma";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      this.associations = [];
      for (let i = 0; i < entry_count; i++) {
        const id = this.version < 1 ? stream.readUint16() : stream.readUint32();
        const props = [];
        const association_count = stream.readUint8();
        for (let j = 0; j < association_count; j++) {
          const tmp = stream.readUint8();
          props.push({
            essential: (tmp & 128) >> 7 === 1,
            property_index: this.flags & 1 ? (tmp & 127) << 8 | stream.readUint8() : tmp & 127
          });
        }
        this.associations.push({
          id,
          props
        });
      }
    }
  };
  var irotBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ImageRotation";
    }
    static {
      this.fourcc = "irot";
    }
    parse(stream) {
      this.angle = stream.readUint8() & 3;
    }
  };
  var ispeBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ImageSpatialExtentsProperty";
    }
    static {
      this.fourcc = "ispe";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.image_width = stream.readUint32();
      this.image_height = stream.readUint32();
    }
  };
  var itaiBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TAITimestampBox";
    }
    static {
      this.fourcc = "itai";
    }
    parse(stream) {
      this.TAI_timestamp = stream.readUint64();
      const status_bits = stream.readUint8();
      this.sychronization_state = status_bits >> 7 & 1;
      this.timestamp_generation_failure = status_bits >> 6 & 1;
      this.timestamp_is_modified = status_bits >> 5 & 1;
    }
  };
  var kindBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "KindBox";
    }
    static {
      this.fourcc = "kind";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.schemeURI = stream.readCString();
      if (!this.isEndOfBox(stream)) this.value = stream.readCString();
    }
    /** @bundle writing/kind.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = this.schemeURI.length + 1 + (this.value ? this.value.length + 1 : 0);
      this.writeHeader(stream);
      stream.writeCString(this.schemeURI);
      if (this.value) stream.writeCString(this.value);
    }
  };
  var levaBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "LevelAssignmentBox";
    }
    static {
      this.fourcc = "leva";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const count = stream.readUint8();
      this.levels = [];
      for (let i = 0; i < count; i++) {
        const level = {};
        this.levels[i] = level;
        level.track_ID = stream.readUint32();
        const tmp_byte = stream.readUint8();
        level.padding_flag = tmp_byte >> 7;
        level.assignment_type = tmp_byte & 127;
        switch (level.assignment_type) {
          case 0:
            level.grouping_type = stream.readString(4);
            break;
          case 1:
            level.grouping_type = stream.readString(4);
            level.grouping_type_parameter = stream.readUint32();
            break;
          case 2:
            break;
          case 3:
            break;
          case 4:
            level.sub_track_id = stream.readUint32();
            break;
          default:
            Log.warn("BoxParser", `Unknown level assignment type: ${level.assignment_type}`);
        }
      }
    }
  };
  var lhvCBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "LHEVCConfigurationBox";
    }
    static {
      this.fourcc = "lhvC";
    }
    parse(stream) {
      this.configurationVersion = stream.readUint8();
      this.min_spatial_segmentation_idc = stream.readUint16() & 4095;
      this.parallelismType = stream.readUint8() & 3;
      let tmp_byte = stream.readUint8();
      this.numTemporalLayers = (tmp_byte & 13) >> 3;
      this.temporalIdNested = (tmp_byte & 4) >> 2;
      this.lengthSizeMinusOne = tmp_byte & 3;
      this.nalu_arrays = [];
      const numOfArrays = stream.readUint8();
      for (let i = 0; i < numOfArrays; i++) {
        const nalu_array = [];
        this.nalu_arrays.push(nalu_array);
        tmp_byte = stream.readUint8();
        nalu_array.completeness = (tmp_byte & 128) >> 7;
        nalu_array.nalu_type = tmp_byte & 63;
        const numNalus = stream.readUint16();
        for (let j = 0; j < numNalus; j++) {
          const length = stream.readUint16();
          nalu_array.push({ data: stream.readUint8Array(length) });
        }
      }
    }
  };
  var lselBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "LayerSelectorProperty";
    }
    static {
      this.fourcc = "lsel";
    }
    parse(stream) {
      this.layer_id = stream.readUint16();
    }
  };
  var maxrBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintmaxrate";
    }
    static {
      this.fourcc = "maxr";
    }
    parse(stream) {
      this.period = stream.readUint32();
      this.bytes = stream.readUint32();
    }
  };
  var ColorPoint = class {
    constructor(x, y) {
      this.x = x;
      this.y = y;
    }
    toString() {
      return "(" + this.x + "," + this.y + ")";
    }
  };
  var mdcvBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MasteringDisplayColourVolumeBox";
    }
    static {
      this.fourcc = "mdcv";
    }
    parse(stream) {
      this.display_primaries = [];
      this.display_primaries[0] = new ColorPoint(stream.readUint16(), stream.readUint16());
      this.display_primaries[1] = new ColorPoint(stream.readUint16(), stream.readUint16());
      this.display_primaries[2] = new ColorPoint(stream.readUint16(), stream.readUint16());
      this.white_point = new ColorPoint(stream.readUint16(), stream.readUint16());
      this.max_display_mastering_luminance = stream.readUint32();
      this.min_display_mastering_luminance = stream.readUint32();
    }
  };
  var mfroBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MovieFragmentRandomAccessOffsetBox";
    }
    static {
      this.fourcc = "mfro";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this._size = stream.readUint32();
    }
  };
  var mskCBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "MaskConfigurationProperty";
    }
    static {
      this.fourcc = "mskC";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.bits_per_pixel = stream.readUint8();
    }
  };
  var npckBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintPacketsSent";
    }
    static {
      this.fourcc = "npck";
    }
    parse(stream) {
      this.packetssent = stream.readUint32();
    }
  };
  var numpBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintPacketsSent";
    }
    static {
      this.fourcc = "nump";
    }
    parse(stream) {
      this.packetssent = stream.readUint64();
    }
  };
  var PaddingBit = class {
    constructor(pad1, pad2) {
      this.pad1 = pad1;
      this.pad2 = pad2;
    }
  };
  var padbBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "PaddingBitsBox";
    }
    static {
      this.fourcc = "padb";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const sample_count = stream.readUint32();
      this.padbits = [];
      for (let i = 0; i < Math.floor((sample_count + 1) / 2); i++) {
        const bits = stream.readUint8();
        const pad1 = (bits & 112) >> 4;
        const pad2 = bits & 7;
        this.padbits.push(new PaddingBit(pad1, pad2));
      }
    }
  };
  var paspBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "PixelAspectRatioBox";
    }
    static {
      this.fourcc = "pasp";
    }
    parse(stream) {
      this.hSpacing = stream.readUint32();
      this.vSpacing = stream.readUint32();
    }
  };
  var paylBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CuePayloadBox";
    }
    static {
      this.fourcc = "payl";
    }
    parse(stream) {
      this.text = stream.readString(this.size - this.hdr_size);
    }
  };
  var paytBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintpayloadID";
    }
    static {
      this.fourcc = "payt";
    }
    parse(stream) {
      this.payloadID = stream.readUint32();
      const count = stream.readUint8();
      this.rtpmap_string = stream.readString(count);
    }
  };
  var pdinBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ProgressiveDownloadInfoBox";
      this.rate = [];
      this.initial_delay = [];
    }
    static {
      this.fourcc = "pdin";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const count = (this.size - this.hdr_size) / 8;
      for (let i = 0; i < count; i++) {
        this.rate[i] = stream.readUint32();
        this.initial_delay[i] = stream.readUint32();
      }
    }
  };
  var pixiBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "PixelInformationProperty";
    }
    static {
      this.fourcc = "pixi";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.num_channels = stream.readUint8();
      this.bits_per_channels = [];
      for (let i = 0; i < this.num_channels; i++) this.bits_per_channels[i] = stream.readUint8();
    }
  };
  var pmaxBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintlargestpacket";
    }
    static {
      this.fourcc = "pmax";
    }
    parse(stream) {
      this.bytes = stream.readUint32();
    }
  };
  var prdiBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ProgressiveDerivedImageItemInformationProperty";
    }
    static {
      this.fourcc = "prdi";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.step_count = stream.readUint16();
      this.item_count = [];
      if (this.flags & 2) for (let i = 0; i < this.step_count; i++) this.item_count[i] = stream.readUint16();
    }
  };
  var prfrBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ProjectionFormatBox";
    }
    static {
      this.fourcc = "prfr";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.projection_type = stream.readUint8() & 31;
    }
  };
  var prftBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ProducerReferenceTimeBox";
    }
    static {
      this.fourcc = "prft";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.ref_track_id = stream.readUint32();
      this.ntp_timestamp = stream.readUint64();
      if (this.version === 0) this.media_time = stream.readUint32();
      else this.media_time = stream.readUint64();
    }
  };
  var psshBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ProtectionSystemSpecificHeaderBox";
    }
    static {
      this.fourcc = "pssh";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.system_id = parseHex16(stream);
      this.kid = [];
      if (this.version > 0) {
        const count = stream.readUint32();
        for (let i = 0; i < count; i++) this.kid[i] = parseHex16(stream);
      }
      const datasize = stream.readUint32();
      if (datasize > 0) this.protection_data = stream.readUint8Array(datasize);
    }
  };
  var clefBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackCleanApertureDimensionsBox";
    }
    static {
      this.fourcc = "clef";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.width = stream.readUint32();
      this.height = stream.readUint32();
    }
  };
  function parseItifData(type, data) {
    if (type === dataBox.Types.UTF8) return new TextDecoder("utf-8").decode(data);
    const view = new DataView(data.buffer);
    if (type === dataBox.Types.BE_UNSIGNED_INT) if (data.length === 1) return view.getUint8(0);
    else if (data.length === 2) return view.getUint16(0, false);
    else if (data.length === 4) return view.getUint32(0, false);
    else if (data.length === 8) return view.getBigUint64(0, false);
    else throw new Error("Unsupported ITIF_TYPE_BE_UNSIGNED_INT length " + data.length);
    else if (type === dataBox.Types.BE_SIGNED_INT) if (data.length === 1) return view.getInt8(0);
    else if (data.length === 2) return view.getInt16(0, false);
    else if (data.length === 4) return view.getInt32(0, false);
    else if (data.length === 8) return view.getBigInt64(0, false);
    else throw new Error("Unsupported ITIF_TYPE_BE_SIGNED_INT length " + data.length);
    else if (type === dataBox.Types.BE_FLOAT32) return view.getFloat32(0, false);
    Log.warn("DataBox", "Unsupported or unimplemented itif data type: " + type);
  }
  var dataBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "DataBox";
    }
    static {
      this.fourcc = "data";
    }
    static {
      this.Types = {
        RESERVED: 0,
        UTF8: 1,
        UTF16: 2,
        SJIS: 3,
        UTF8_SORT: 4,
        UTF16_SORT: 5,
        JPEG: 13,
        PNG: 14,
        BE_SIGNED_INT: 21,
        BE_UNSIGNED_INT: 22,
        BE_FLOAT32: 23,
        BE_FLOAT64: 24,
        BMP: 27,
        QT_ATOM: 28,
        BE_SIGNED_INT8: 65,
        BE_SIGNED_INT16: 66,
        BE_SIGNED_INT32: 67,
        BE_FLOAT32_POINT: 70,
        BE_FLOAT32_DIMENSIONS: 71,
        BE_FLOAT32_RECT: 72,
        BE_SIGNED_INT64: 74,
        BE_UNSIGNED_INT8: 75,
        BE_UNSIGNED_INT16: 76,
        BE_UNSIGNED_INT32: 77,
        BE_UNSIGNED_INT64: 78,
        BE_FLOAT64_AFFINE_TRANSFORM: 79
      };
    }
    parse(stream) {
      this.valueType = stream.readUint32();
      this.country = stream.readUint16();
      if (this.country > 255) {
        stream.seek(stream.getPosition() - 2);
        this.countryString = stream.readString(2);
      }
      this.language = stream.readUint16();
      if (this.language > 255) {
        stream.seek(stream.getPosition() - 2);
        this.parseLanguage(stream);
      }
      this.raw = stream.readUint8Array(this.size - this.hdr_size - 8);
      this.value = parseItifData(this.valueType, this.raw);
    }
  };
  var enofBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackEncodedPixelsDimensionsBox";
    }
    static {
      this.fourcc = "enof";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.width = stream.readUint32();
      this.height = stream.readUint32();
    }
  };
  var ilstBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "IlstBox";
    }
    static {
      this.fourcc = "ilst";
    }
    parse(stream) {
      this.list = {};
      let total = this.size - this.hdr_size;
      while (total > 0) {
        const size = stream.readUint32();
        const index = stream.readUint32();
        const res = parseOneBox(stream, false, size - 8);
        if (res.code === 1) this.list[index] = res.box;
        total -= size;
      }
    }
  };
  var keysBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "KeysBox";
    }
    static {
      this.fourcc = "keys";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.count = stream.readUint32();
      this.keys = {};
      for (let i = 0; i < this.count; i++) {
        const len = stream.readUint32();
        this.keys[i + 1] = stream.readString(len - 4);
      }
    }
  };
  var profBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackProductionApertureDimensionsBox";
    }
    static {
      this.fourcc = "prof";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.width = stream.readUint32();
      this.height = stream.readUint32();
    }
  };
  var taptBox = class extends ContainerBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackApertureModeDimensionsBox";
      this.clefs = [];
      this.profs = [];
      this.enofs = [];
      this.subBoxNames = [
        "clef",
        "prof",
        "enof"
      ];
    }
    static {
      this.fourcc = "tapt";
    }
  };
  var rtp_Box = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "rtpmoviehintinformation";
    }
    static {
      this.fourcc = "rtp ";
    }
    parse(stream) {
      this.descriptionformat = stream.readString(4);
      this.sdptext = stream.readString(this.size - this.hdr_size - 4);
    }
  };
  var saioBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleAuxiliaryInformationOffsetsBox";
    }
    static {
      this.fourcc = "saio";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.flags & 1) {
        this.aux_info_type = stream.readString(4);
        this.aux_info_type_parameter = stream.readUint32();
      }
      this.entry_count = stream.readUint32();
      this.offset = [];
      for (let i = 0; i < this.entry_count; i++) if (this.version === 0) this.offset[i] = stream.readUint32();
      else this.offset[i] = stream.readUint64();
    }
  };
  var saizBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleAuxiliaryInformationSizesBox";
    }
    static {
      this.fourcc = "saiz";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.flags & 1) {
        this.aux_info_type = stream.readString(4);
        this.aux_info_type_parameter = stream.readUint32();
      }
      this.default_sample_info_size = stream.readUint8();
      this.sample_count = stream.readUint32();
      this.sample_info_size = [];
      if (this.default_sample_info_size === 0) for (let i = 0; i < this.sample_count; i++) this.sample_info_size[i] = stream.readUint8();
    }
  };
  var Pixel = class {
    constructor(bad_pixel_row, bad_pixel_column) {
      this.bad_pixel_row = bad_pixel_row;
      this.bad_pixel_column = bad_pixel_column;
    }
    toString() {
      return "[row: " + this.bad_pixel_row + ", column: " + this.bad_pixel_column + "]";
    }
  };
  var sbpmBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SensorBadPixelsMapBox";
    }
    static {
      this.fourcc = "sbpm";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.component_count = stream.readUint16();
      this.component_index = [];
      for (let i = 0; i < this.component_count; i++) this.component_index.push(stream.readUint16());
      const flags = stream.readUint8();
      this.correction_applied = 128 === (flags & 128);
      this.num_bad_rows = stream.readUint32();
      this.num_bad_cols = stream.readUint32();
      this.num_bad_pixels = stream.readUint32();
      this.bad_rows = [];
      this.bad_columns = [];
      this.bad_pixels = [];
      for (let i = 0; i < this.num_bad_rows; i++) this.bad_rows.push(stream.readUint32());
      for (let i = 0; i < this.num_bad_cols; i++) this.bad_columns.push(stream.readUint32());
      for (let i = 0; i < this.num_bad_pixels; i++) {
        const row = stream.readUint32();
        const col = stream.readUint32();
        this.bad_pixels.push(new Pixel(row, col));
      }
    }
  };
  var schmBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SchemeTypeBox";
    }
    static {
      this.fourcc = "schm";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.scheme_type = stream.readString(4);
      this.scheme_version = stream.readUint32();
      if (this.flags & 1) this.scheme_uri = stream.readString(this.size - this.hdr_size - 8);
    }
  };
  var sdp_Box = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "rtptracksdphintinformation";
    }
    static {
      this.fourcc = "sdp ";
    }
    parse(stream) {
      this.sdptext = stream.readString(this.size - this.hdr_size);
    }
  };
  var sencBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SampleEncryptionBox";
    }
    static {
      this.fourcc = "senc";
    }
  };
  var SmDmBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SMPTE2086MasteringDisplayMetadataBox";
    }
    static {
      this.fourcc = "SmDm";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.primaryRChromaticity_x = stream.readUint16();
      this.primaryRChromaticity_y = stream.readUint16();
      this.primaryGChromaticity_x = stream.readUint16();
      this.primaryGChromaticity_y = stream.readUint16();
      this.primaryBChromaticity_x = stream.readUint16();
      this.primaryBChromaticity_y = stream.readUint16();
      this.whitePointChromaticity_x = stream.readUint16();
      this.whitePointChromaticity_y = stream.readUint16();
      this.luminanceMax = stream.readUint32();
      this.luminanceMin = stream.readUint32();
    }
  };
  var sratBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SamplingRateBox";
    }
    static {
      this.fourcc = "srat";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.sampling_rate = stream.readUint32();
    }
  };
  var stdpBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "DegradationPriorityBox";
    }
    static {
      this.fourcc = "stdp";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const count = (this.size - this.hdr_size) / 2;
      this.priority = [];
      for (let i = 0; i < count; i++) this.priority[i] = stream.readUint16();
    }
  };
  var striBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SubTrackInformationBox";
    }
    static {
      this.fourcc = "stri";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.switch_group = stream.readUint16();
      this.alternate_group = stream.readUint16();
      this.sub_track_id = stream.readUint32();
      const count = (this.size - this.hdr_size - 8) / 4;
      this.attribute_list = [];
      for (let i = 0; i < count; i++) this.attribute_list[i] = stream.readUint32();
    }
  };
  var stsgBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SubTrackSampleGroupBox";
    }
    static {
      this.fourcc = "stsg";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.grouping_type = stream.readUint32();
      const count = stream.readUint16();
      this.group_description_index = [];
      for (let i = 0; i < count; i++) this.group_description_index[i] = stream.readUint32();
    }
  };
  var stshBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "ShadowSyncSampleBox";
    }
    static {
      this.fourcc = "stsh";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      this.shadowed_sample_numbers = [];
      this.sync_sample_numbers = [];
      if (this.version === 0) for (let i = 0; i < entry_count; i++) {
        this.shadowed_sample_numbers.push(stream.readUint32());
        this.sync_sample_numbers.push(stream.readUint32());
      }
    }
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 4 + 8 * this.shadowed_sample_numbers.length;
      this.writeHeader(stream);
      stream.writeUint32(this.shadowed_sample_numbers.length);
      for (let i = 0; i < this.shadowed_sample_numbers.length; i++) {
        stream.writeUint32(this.shadowed_sample_numbers[i]);
        stream.writeUint32(this.sync_sample_numbers[i]);
      }
    }
  };
  var stssBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SyncSampleBox";
    }
    static {
      this.fourcc = "stss";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      if (this.version === 0) {
        this.sample_numbers = [];
        for (let i = 0; i < entry_count; i++) this.sample_numbers.push(stream.readUint32());
      }
    }
    /** @bundle writing/stss.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = 4 + 4 * this.sample_numbers.length;
      this.writeHeader(stream);
      stream.writeUint32(this.sample_numbers.length);
      stream.writeUint32Array(this.sample_numbers);
    }
  };
  var stviBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "StereoVideoBox";
    }
    static {
      this.fourcc = "stvi";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const tmp32 = stream.readUint32();
      this.single_view_allowed = tmp32 & 3;
      this.stereo_scheme = stream.readUint32();
      const length = stream.readUint32();
      this.stereo_indication_type = stream.readString(length);
      this.boxes = [];
      while (stream.getPosition() < this.start + this.size) {
        const ret = parseOneBox(stream, false, this.size - (stream.getPosition() - this.start));
        if (ret.code === 1) {
          const box = ret.box;
          this.boxes.push(box);
          this[box.type] = box;
        } else return;
      }
    }
  };
  var stz2Box = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "CompactSampleSizeBox";
    }
    static {
      this.fourcc = "stz2";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.sample_sizes = [];
      if (this.version === 0) {
        this.reserved = stream.readUint24();
        this.field_size = stream.readUint8();
        const sample_count = stream.readUint32();
        if (this.field_size === 4) for (let i = 0; i < sample_count; i += 2) {
          const tmp = stream.readUint8();
          this.sample_sizes[i] = tmp >> 4 & 15;
          this.sample_sizes[i + 1] = tmp & 15;
        }
        else if (this.field_size === 8) for (let i = 0; i < sample_count; i++) this.sample_sizes[i] = stream.readUint8();
        else if (this.field_size === 16) for (let i = 0; i < sample_count; i++) this.sample_sizes[i] = stream.readUint16();
        else Log.error("BoxParser", "Error in length field in stz2 box", stream.isofile);
      }
    }
  };
  var subsBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "SubSampleInformationBox";
    }
    static {
      this.fourcc = "subs";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const entry_count = stream.readUint32();
      this.entries = [];
      let subsample_count;
      for (let i = 0; i < entry_count; i++) {
        const sampleInfo = {};
        this.entries[i] = sampleInfo;
        sampleInfo.sample_delta = stream.readUint32();
        sampleInfo.subsamples = [];
        subsample_count = stream.readUint16();
        if (subsample_count > 0) for (let j = 0; j < subsample_count; j++) {
          const subsample = {};
          sampleInfo.subsamples.push(subsample);
          if (this.version === 1) subsample.size = stream.readUint32();
          else subsample.size = stream.readUint16();
          subsample.priority = stream.readUint8();
          subsample.discardable = stream.readUint8();
          subsample.codec_specific_parameters = stream.readUint32();
        }
      }
    }
  };
  var taicBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TAIClockInfoBox";
    }
    static {
      this.fourcc = "taic";
    }
    parse(stream) {
      this.time_uncertainty = stream.readUint64();
      this.clock_resolution = stream.readUint32();
      this.clock_drift_rate = stream.readInt32();
      const reserved_byte = stream.readUint8();
      this.clock_type = (reserved_byte & 192) >> 6;
    }
  };
  var tencBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackEncryptionBox";
    }
    static {
      this.fourcc = "tenc";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      stream.readUint8();
      if (this.version === 0) stream.readUint8();
      else {
        const tmp = stream.readUint8();
        this.default_crypt_byte_block = tmp >> 4 & 15;
        this.default_skip_byte_block = tmp & 15;
      }
      this.default_isProtected = stream.readUint8();
      this.default_Per_Sample_IV_Size = stream.readUint8();
      this.default_KID = parseHex16(stream);
      if (this.default_isProtected === 1 && this.default_Per_Sample_IV_Size === 0) {
        this.default_constant_IV_size = stream.readUint8();
        this.default_constant_IV = stream.readUint8Array(this.default_constant_IV_size);
      }
    }
  };
  var TfraEntry = class {
  };
  var tfraBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackFragmentRandomAccessBox";
    }
    static {
      this.fourcc = "tfra";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.track_ID = stream.readUint32();
      stream.readUint24();
      const tmp_byte = stream.readUint8();
      this.length_size_of_traf_num = tmp_byte >> 4 & 3;
      this.length_size_of_trun_num = tmp_byte >> 2 & 3;
      this.length_size_of_sample_num = tmp_byte & 3;
      this.entries = [];
      const number_of_entries = stream.readUint32();
      for (let i = 0; i < number_of_entries; i++) {
        const entry = new TfraEntry();
        if (this.version === 1) {
          entry.time = stream.readUint64();
          entry.moof_offset = stream.readUint64();
        } else {
          entry.time = stream.readUint32();
          entry.moof_offset = stream.readUint32();
        }
        entry.traf_number = stream["readUint" + 8 * (this.length_size_of_traf_num + 1)]();
        entry.trun_number = stream["readUint" + 8 * (this.length_size_of_trun_num + 1)]();
        entry.sample_delta = stream["readUint" + 8 * (this.length_size_of_sample_num + 1)]();
        this.entries.push(entry);
      }
    }
  };
  var tmaxBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintmaxrelativetime";
    }
    static {
      this.fourcc = "tmax";
    }
    parse(stream) {
      this.time = stream.readUint32();
    }
  };
  var tminBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintminrelativetime";
    }
    static {
      this.fourcc = "tmin";
    }
    parse(stream) {
      this.time = stream.readUint32();
    }
  };
  var totlBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintBytesSent";
    }
    static {
      this.fourcc = "totl";
    }
    parse(stream) {
      this.bytessent = stream.readUint32();
    }
  };
  var tpayBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintBytesSent";
    }
    static {
      this.fourcc = "tpay";
    }
    parse(stream) {
      this.bytessent = stream.readUint32();
    }
  };
  var tpylBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintBytesSent";
    }
    static {
      this.fourcc = "tpyl";
    }
    parse(stream) {
      this.bytessent = stream.readUint64();
    }
  };
  var msrcTrackGroupTypeBox = class extends TrackGroupTypeBox {
    static {
      this.fourcc = "msrc";
    }
  };
  var trefBox = class trefBox2 extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackReferenceBox";
      this.references = [];
    }
    static {
      this.fourcc = "tref";
    }
    static {
      this.allowed_types = [
        "hint",
        "cdsc",
        "font",
        "hind",
        "vdep",
        "vplx",
        "subt",
        "thmb",
        "auxl",
        "cdtg",
        "shsc",
        "aest"
      ];
    }
    parse(stream) {
      while (stream.getPosition() < this.start + this.size) {
        const ret = parseOneBox(stream, true, this.size - (stream.getPosition() - this.start));
        if (ret.code === 1) {
          if (!trefBox2.allowed_types.includes(ret.type)) Log.warn("BoxParser", `Unknown track reference type: '${ret.type}'`);
          const box = new TrackReferenceTypeBox(ret.type, ret.size, ret.hdr_size, ret.start);
          if (box.write === Box.prototype.write && box.type !== "mdat") {
            Log.info("BoxParser", "TrackReference " + box.type + " box writing not yet implemented, keeping unparsed data in memory for later write");
            box.parseDataAndRewind(stream);
          }
          box.parse(stream);
          this.references.push(box);
        } else return;
      }
    }
  };
  var trepBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackExtensionPropertiesBox";
    }
    static {
      this.fourcc = "trep";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.track_ID = stream.readUint32();
      this.boxes = [];
      while (stream.getPosition() < this.start + this.size) {
        const ret = parseOneBox(stream, false, this.size - (stream.getPosition() - this.start));
        if (ret.code === 1) {
          const box = ret.box;
          this.boxes.push(box);
        } else return;
      }
    }
  };
  var trpyBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "hintBytesSent";
    }
    static {
      this.fourcc = "trpy";
    }
    parse(stream) {
      this.bytessent = stream.readUint64();
    }
  };
  var tselBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TrackSelectionBox";
    }
    static {
      this.fourcc = "tsel";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.switch_group = stream.readUint32();
      const count = (this.size - this.hdr_size - 4) / 4;
      this.attribute_list = [];
      for (let i = 0; i < count; i++) this.attribute_list[i] = stream.readUint32();
    }
  };
  var txtcBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TextConfigBox";
    }
    static {
      this.fourcc = "txtc";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.config = stream.readCString();
    }
  };
  var tycoBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "TypeCombinationBox";
    }
    static {
      this.fourcc = "tyco";
    }
    parse(stream) {
      const count = (this.size - this.hdr_size) / 4;
      this.compatible_brands = [];
      for (let i = 0; i < count; i++) this.compatible_brands[i] = stream.readString(4);
    }
  };
  var udesBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "UserDescriptionProperty";
    }
    static {
      this.fourcc = "udes";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.lang = stream.readCString();
      this.name = stream.readCString();
      this.description = stream.readCString();
      this.tags = stream.readCString();
    }
  };
  var uncCBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "UncompressedFrameConfigBox";
    }
    static {
      this.fourcc = "uncC";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.profile = stream.readString(4);
      if (this.version === 1) {
      } else if (this.version === 0) {
        this.component_count = stream.readUint32();
        this.component_index = [];
        this.component_bit_depth_minus_one = [];
        this.component_format = [];
        this.component_align_size = [];
        for (let i = 0; i < this.component_count; i++) {
          this.component_index.push(stream.readUint16());
          this.component_bit_depth_minus_one.push(stream.readUint8());
          this.component_format.push(stream.readUint8());
          this.component_align_size.push(stream.readUint8());
        }
        this.sampling_type = stream.readUint8();
        this.interleave_type = stream.readUint8();
        this.block_size = stream.readUint8();
        const flags = stream.readUint8();
        this.component_little_endian = flags >> 7 & 1;
        this.block_pad_lsb = flags >> 6 & 1;
        this.block_little_endian = flags >> 5 & 1;
        this.block_reversed = flags >> 4 & 1;
        this.pad_unknown = flags >> 3 & 1;
        this.pixel_size = stream.readUint32();
        this.row_align_size = stream.readUint32();
        this.tile_align_size = stream.readUint32();
        this.num_tile_cols_minus_one = stream.readUint32();
        this.num_tile_rows_minus_one = stream.readUint32();
      }
    }
  };
  var urnBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "DataEntryUrnBox";
    }
    static {
      this.fourcc = "urn ";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.name = stream.readCString();
      if (this.size - this.hdr_size - this.name.length - 1 > 0) this.location = stream.readCString();
    }
    /** @bundle writing/urn.js */
    write(stream) {
      this.version = 0;
      this.flags = 0;
      this.size = this.name.length + 1 + (this.location ? this.location.length + 1 : 0);
      this.writeHeader(stream);
      stream.writeCString(this.name);
      if (this.location) stream.writeCString(this.location);
    }
  };
  var vttCBox = class extends Box {
    constructor(..._args) {
      super(..._args);
      this.box_name = "WebVTTConfigurationBox";
    }
    static {
      this.fourcc = "vttC";
    }
    parse(stream) {
      this.text = stream.readString(this.size - this.hdr_size);
    }
  };
  var vvnCBox = class extends FullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "VvcNALUConfigBox";
    }
    static {
      this.fourcc = "vvnC";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      const tmp = stream.readUint8();
      this.lengthSizeMinusOne = tmp & 3;
    }
  };
  var alstSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "alst";
    }
    parse(stream) {
      const roll_count = stream.readUint16();
      this.first_output_sample = stream.readUint16();
      this.sample_offset = [];
      for (let i = 0; i < roll_count; i++) this.sample_offset[i] = stream.readUint32();
      const remaining = this.description_length - 4 - 4 * roll_count;
      this.num_output_samples = [];
      this.num_total_samples = [];
      for (let i = 0; i < remaining / 4; i++) {
        this.num_output_samples[i] = stream.readUint16();
        this.num_total_samples[i] = stream.readUint16();
      }
    }
  };
  var avllSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "avll";
    }
    parse(stream) {
      this.layerNumber = stream.readUint8();
      this.accurateStatisticsFlag = stream.readUint8();
      this.avgBitRate = stream.readUint16();
      this.avgFrameRate = stream.readUint16();
    }
  };
  var avssSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "avss";
    }
    parse(stream) {
      this.subSequenceIdentifier = stream.readUint16();
      this.layerNumber = stream.readUint8();
      const tmp_byte = stream.readUint8();
      this.durationFlag = tmp_byte >> 7;
      this.avgRateFlag = tmp_byte >> 6 & 1;
      if (this.durationFlag) this.duration = stream.readUint32();
      if (this.avgRateFlag) {
        this.accurateStatisticsFlag = stream.readUint8();
        this.avgBitRate = stream.readUint16();
        this.avgFrameRate = stream.readUint16();
      }
      this.dependency = [];
      const numReferences = stream.readUint8();
      for (let i = 0; i < numReferences; i++) this.dependency.push({
        subSeqDirectionFlag: stream.readUint8(),
        layerNumber: stream.readUint8(),
        subSequenceIdentifier: stream.readUint16()
      });
    }
  };
  var dtrtSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "dtrt";
    }
    parse(_stream) {
      Log.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
    }
  };
  var mvifSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "mvif";
    }
    parse(_stream) {
      Log.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
    }
  };
  var prolSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "prol";
    }
    parse(stream) {
      this.roll_distance = stream.readInt16();
    }
  };
  var rapSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "rap ";
    }
    parse(stream) {
      const tmp_byte = stream.readUint8();
      this.num_leading_samples_known = tmp_byte >> 7;
      this.num_leading_samples = tmp_byte & 127;
    }
  };
  var rashSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "rash";
    }
    parse(stream) {
      this.operation_point_count = stream.readUint16();
      if (this.description_length !== 2 + (this.operation_point_count === 1 ? 2 : this.operation_point_count * 6) + 9) {
        Log.warn("BoxParser", "Mismatch in " + this.grouping_type + " sample group length");
        this.data = stream.readUint8Array(this.description_length - 2);
      } else {
        if (this.operation_point_count === 1) this.target_rate_share = stream.readUint16();
        else {
          this.target_rate_share = [];
          this.available_bitrate = [];
          for (let i = 0; i < this.operation_point_count; i++) {
            this.available_bitrate[i] = stream.readUint32();
            this.target_rate_share[i] = stream.readUint16();
          }
        }
        this.maximum_bitrate = stream.readUint32();
        this.minimum_bitrate = stream.readUint32();
        this.discard_priority = stream.readUint8();
      }
    }
  };
  var rollSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "roll";
    }
    parse(stream) {
      this.roll_distance = stream.readInt16();
    }
  };
  var scifSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "scif";
    }
    parse(_stream) {
      Log.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
    }
  };
  var scnmSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "scnm";
    }
    parse(_stream) {
      Log.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
    }
  };
  var seigSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "seig";
    }
    parse(stream) {
      this.reserved = stream.readUint8();
      const tmp = stream.readUint8();
      this.crypt_byte_block = tmp >> 4;
      this.skip_byte_block = tmp & 15;
      this.isProtected = stream.readUint8();
      this.Per_Sample_IV_Size = stream.readUint8();
      this.KID = parseHex16(stream);
      this.constant_IV_size = 0;
      this.constant_IV = 0;
      if (this.isProtected === 1 && this.Per_Sample_IV_Size === 0) {
        this.constant_IV_size = stream.readUint8();
        this.constant_IV = stream.readUint8Array(this.constant_IV_size);
      }
    }
  };
  var stsaSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "stsa";
    }
    parse(_stream) {
      Log.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
    }
  };
  var syncSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "sync";
    }
    parse(stream) {
      const tmp_byte = stream.readUint8();
      this.NAL_unit_type = tmp_byte & 63;
    }
  };
  var teleSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "tele";
    }
    parse(stream) {
      const tmp_byte = stream.readUint8();
      this.level_independently_decodable = tmp_byte >> 7;
    }
  };
  var tsasSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "tsas";
    }
    parse(_stream) {
      Log.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
    }
  };
  var tsclSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "tscl";
    }
    parse(_stream) {
      Log.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
    }
  };
  var viprSampleGroupEntry = class extends SampleGroupEntry {
    static {
      this.grouping_type = "vipr";
    }
    parse(_stream) {
      Log.warn("BoxParser", "Sample Group type: " + this.grouping_type + " not fully parsed");
    }
  };
  var UUIDBox = class extends Box {
    static {
      this.fourcc = "uuid";
    }
  };
  var UUIDFullBox = class extends FullBox {
    static {
      this.fourcc = "uuid";
    }
  };
  var piffLsmBox = class extends UUIDFullBox {
    constructor(..._args) {
      super(..._args);
      this.box_name = "LiveServerManifestBox";
    }
    static {
      this.uuid = "a5d40b30e81411ddba2f0800200c9a66";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.LiveServerManifest = stream.readString(this.size - this.hdr_size).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }
  };
  var piffPsshBox = class extends UUIDFullBox {
    constructor(..._args2) {
      super(..._args2);
      this.box_name = "PiffProtectionSystemSpecificHeaderBox";
    }
    static {
      this.uuid = "d08a4f1810f34a82b6c832d8aba183d3";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.system_id = parseHex16(stream);
      const datasize = stream.readUint32();
      if (datasize > 0) this.data = stream.readUint8Array(datasize);
    }
  };
  var piffSencBox = class extends UUIDFullBox {
    constructor(..._args3) {
      super(..._args3);
      this.box_name = "PiffSampleEncryptionBox";
    }
    static {
      this.uuid = "a2394f525a9b4f14a2446c427c648df4";
    }
  };
  var piffTencBox = class extends UUIDFullBox {
    constructor(..._args4) {
      super(..._args4);
      this.box_name = "PiffTrackEncryptionBox";
    }
    static {
      this.uuid = "8974dbce7be74c5184f97148f9882554";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.default_AlgorithmID = stream.readUint24();
      this.default_IV_size = stream.readUint8();
      this.default_KID = parseHex16(stream);
    }
  };
  var piffTfrfBox = class extends UUIDFullBox {
    constructor(..._args5) {
      super(..._args5);
      this.box_name = "TfrfBox";
    }
    static {
      this.uuid = "d4807ef2ca3946958e5426cb9e46a79f";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      this.fragment_count = stream.readUint8();
      this.entries = [];
      for (let i = 0; i < this.fragment_count; i++) {
        let absolute_time = 0;
        let absolute_duration = 0;
        if (this.version === 1) {
          absolute_time = stream.readUint64();
          absolute_duration = stream.readUint64();
        } else {
          absolute_time = stream.readUint32();
          absolute_duration = stream.readUint32();
        }
        this.entries.push({
          absolute_time,
          absolute_duration
        });
      }
    }
  };
  var piffTfxdBox = class extends UUIDFullBox {
    constructor(..._args6) {
      super(..._args6);
      this.box_name = "TfxdBox";
    }
    static {
      this.uuid = "6d1d9b0542d544e680e2141daff757b2";
    }
    parse(stream) {
      this.parseFullHeader(stream);
      if (this.version === 1) {
        this.absolute_time = stream.readUint64();
        this.duration = stream.readUint64();
      } else {
        this.absolute_time = stream.readUint32();
        this.duration = stream.readUint32();
      }
    }
  };
  var ItemContentIDPropertyBox = class extends UUIDBox {
    constructor(..._args7) {
      super(..._args7);
      this.box_name = "ItemContentIDProperty";
    }
    static {
      this.uuid = "261ef3741d975bbaacbd9d2c8ea73522";
    }
    parse(stream) {
      this.content_id = stream.readCString();
    }
  };
  var ItemComponentContentIDPropertyBox = class extends UUIDBox {
    constructor(..._args8) {
      super(..._args8);
      this.box_name = "ItemComponentContentIDProperty";
    }
    static {
      this.uuid = "9db9dd6e373c5a4e811021fc83a911fd";
    }
    parse(stream) {
      this.number_of_components = stream.readUint32();
      this.content_ids = [];
      for (let i = 0; i < this.number_of_components; i++) {
        const content_id = stream.readCString();
        this.content_ids.push(content_id);
      }
    }
  };
  var all_boxes_exports = /* @__PURE__ */ __exportAll({
    CoLLBox: () => CoLLBox,
    ItemComponentContentIDPropertyBox: () => ItemComponentContentIDPropertyBox,
    ItemContentIDPropertyBox: () => ItemContentIDPropertyBox,
    OpusSampleEntry: () => OpusSampleEntry,
    SmDmBox: () => SmDmBox,
    a1lxBox: () => a1lxBox,
    a1opBox: () => a1opBox,
    ac_3SampleEntry: () => ac_3SampleEntry,
    ac_4SampleEntry: () => ac_4SampleEntry,
    aebrBox: () => aebrBox,
    afbrBox: () => afbrBox,
    albcBox: () => albcBox,
    alstSampleGroupEntry: () => alstSampleGroupEntry,
    altrBox: () => altrBox,
    auxCBox: () => auxCBox,
    av01SampleEntry: () => av01SampleEntry,
    av1CBox: () => av1CBox,
    avc1SampleEntry: () => avc1SampleEntry,
    avc2SampleEntry: () => avc2SampleEntry,
    avc3SampleEntry: () => avc3SampleEntry,
    avc4SampleEntry: () => avc4SampleEntry,
    avcCBox: () => avcCBox,
    avllSampleGroupEntry: () => avllSampleGroupEntry,
    avs3SampleEntry: () => avs3SampleEntry,
    avssSampleGroupEntry: () => avssSampleGroupEntry,
    brstBox: () => brstBox,
    btrtBox: () => btrtBox,
    bxmlBox: () => bxmlBox,
    ccstBox: () => ccstBox,
    cdefBox: () => cdefBox,
    clapBox: () => clapBox,
    clefBox: () => clefBox,
    clliBox: () => clliBox,
    cmexBox: () => cmexBox,
    cminBox: () => cminBox,
    cmpCBox: () => cmpCBox,
    cmpdBox: () => cmpdBox,
    co64Box: () => co64Box,
    colrBox: () => colrBox,
    coviBox: () => coviBox,
    cprtBox: () => cprtBox,
    cschBox: () => cschBox,
    cslgBox: () => cslgBox,
    cttsBox: () => cttsBox,
    dOpsBox: () => dOpsBox,
    dac3Box: () => dac3Box,
    dataBox: () => dataBox,
    dav1SampleEntry: () => dav1SampleEntry,
    dec3Box: () => dec3Box,
    dfLaBox: () => dfLaBox,
    dimmBox: () => dimmBox,
    dinfBox: () => dinfBox,
    dmax: () => dmax,
    dmedBox: () => dmedBox,
    dobrBox: () => dobrBox,
    drefBox: () => drefBox,
    drepBox: () => drepBox,
    dtrtSampleGroupEntry: () => dtrtSampleGroupEntry,
    dvh1SampleEntry: () => dvh1SampleEntry,
    dvheSampleEntry: () => dvheSampleEntry,
    ec_3SampleEntry: () => ec_3SampleEntry,
    edtsBox: () => edtsBox,
    elngBox: () => elngBox,
    elstBox: () => elstBox,
    emsgBox: () => emsgBox,
    encaSampleEntry: () => encaSampleEntry,
    encmSampleEntry: () => encmSampleEntry,
    encsSampleEntry: () => encsSampleEntry,
    enctSampleEntry: () => enctSampleEntry,
    encuSampleEntry: () => encuSampleEntry,
    encvSampleEntry: () => encvSampleEntry,
    enofBox: () => enofBox,
    eqivBox: () => eqivBox,
    esdsBox: () => esdsBox,
    etypBox: () => etypBox,
    fLaCSampleEntry: () => fLaCSampleEntry,
    favcBox: () => favcBox,
    fielBox: () => fielBox,
    fobrBox: () => fobrBox,
    freeBox: () => freeBox,
    frmaBox: () => frmaBox,
    ftypBox: () => ftypBox,
    grplBox: () => grplBox,
    hdlrBox: () => hdlrBox,
    hev1SampleEntry: () => hev1SampleEntry,
    hev2SampleEntry: () => hev2SampleEntry,
    hinfBox: () => hinfBox,
    hmhdBox: () => hmhdBox,
    hntiBox: () => hntiBox,
    hvc1SampleEntry: () => hvc1SampleEntry,
    hvc2SampleEntry: () => hvc2SampleEntry,
    hvcCBox: () => hvcCBox,
    hvt1SampleEntry: () => hvt1SampleEntry,
    iaugBox: () => iaugBox,
    idatBox: () => idatBox,
    iinfBox: () => iinfBox,
    ilocBox: () => ilocBox,
    ilstBox: () => ilstBox,
    imirBox: () => imirBox,
    infeBox: () => infeBox,
    iodsBox: () => iodsBox,
    ipcoBox: () => ipcoBox,
    ipmaBox: () => ipmaBox,
    iproBox: () => iproBox,
    iprpBox: () => iprpBox,
    irefBox: () => irefBox,
    irotBox: () => irotBox,
    ispeBox: () => ispeBox,
    itaiBox: () => itaiBox,
    j2kHBox: () => j2kHBox,
    j2kiSampleEntry: () => j2kiSampleEntry,
    keysBox: () => keysBox,
    kindBox: () => kindBox,
    levaBox: () => levaBox,
    lhe1SampleEntry: () => lhe1SampleEntry,
    lhv1SampleEntry: () => lhv1SampleEntry,
    lhvCBox: () => lhvCBox,
    lselBox: () => lselBox,
    lvc1SampleEntry: () => lvc1SampleEntry,
    lvcCBox: () => lvcCBox,
    m4aeSampleEntry: () => m4aeSampleEntry,
    maxrBox: () => maxrBox,
    mdatBox: () => mdatBox,
    mdcvBox: () => mdcvBox,
    mdhdBox: () => mdhdBox,
    mdiaBox: () => mdiaBox,
    mecoBox: () => mecoBox,
    mehdBox: () => mehdBox,
    metaBox: () => metaBox,
    mettSampleEntry: () => mettSampleEntry,
    metxSampleEntry: () => metxSampleEntry,
    mfhdBox: () => mfhdBox,
    mfraBox: () => mfraBox,
    mfroBox: () => mfroBox,
    mha1SampleEntry: () => mha1SampleEntry,
    mha2SampleEntry: () => mha2SampleEntry,
    mhm1SampleEntry: () => mhm1SampleEntry,
    mhm2SampleEntry: () => mhm2SampleEntry,
    minfBox: () => minfBox,
    mjp2SampleEntry: () => mjp2SampleEntry,
    mjpgSampleEntry: () => mjpgSampleEntry,
    moofBox: () => moofBox,
    moovBox: () => moovBox,
    mp4aSampleEntry: () => mp4aSampleEntry,
    mp4sSampleEntry: () => mp4sSampleEntry,
    mp4vSampleEntry: () => mp4vSampleEntry,
    mskCBox: () => mskCBox,
    msrcTrackGroupTypeBox: () => msrcTrackGroupTypeBox,
    mvexBox: () => mvexBox,
    mvhdBox: () => mvhdBox,
    mvifSampleGroupEntry: () => mvifSampleGroupEntry,
    nmhdBox: () => nmhdBox,
    npckBox: () => npckBox,
    numpBox: () => numpBox,
    padbBox: () => padbBox,
    panoBox: () => panoBox,
    paspBox: () => paspBox,
    paylBox: () => paylBox,
    paytBox: () => paytBox,
    pdinBox: () => pdinBox,
    piffLsmBox: () => piffLsmBox,
    piffPsshBox: () => piffPsshBox,
    piffSencBox: () => piffSencBox,
    piffTencBox: () => piffTencBox,
    piffTfrfBox: () => piffTfrfBox,
    piffTfxdBox: () => piffTfxdBox,
    pitmBox: () => pitmBox,
    pixiBox: () => pixiBox,
    pmaxBox: () => pmaxBox,
    povdBox: () => povdBox,
    prdiBox: () => prdiBox,
    prfrBox: () => prfrBox,
    prftBox: () => prftBox,
    prgrBox: () => prgrBox,
    profBox: () => profBox,
    prolSampleGroupEntry: () => prolSampleGroupEntry,
    psshBox: () => psshBox,
    pymdBox: () => pymdBox,
    rapSampleGroupEntry: () => rapSampleGroupEntry,
    rashSampleGroupEntry: () => rashSampleGroupEntry,
    resvSampleEntry: () => resvSampleEntry,
    rinfBox: () => rinfBox,
    rollSampleGroupEntry: () => rollSampleGroupEntry,
    rtp_Box: () => rtp_Box,
    saioBox: () => saioBox,
    saizBox: () => saizBox,
    sbgpBox: () => sbgpBox,
    sbpmBox: () => sbpmBox,
    sbttSampleEntry: () => sbttSampleEntry,
    schiBox: () => schiBox,
    schmBox: () => schmBox,
    scifSampleGroupEntry: () => scifSampleGroupEntry,
    scnmSampleGroupEntry: () => scnmSampleGroupEntry,
    sdp_Box: () => sdp_Box,
    sdtpBox: () => sdtpBox,
    seigSampleGroupEntry: () => seigSampleGroupEntry,
    sencBox: () => sencBox,
    sgpdBox: () => sgpdBox,
    sidxBox: () => sidxBox,
    sinfBox: () => sinfBox,
    skipBox: () => skipBox,
    slidBox: () => slidBox,
    smhdBox: () => smhdBox,
    sratBox: () => sratBox,
    ssixBox: () => ssixBox,
    stblBox: () => stblBox,
    stcoBox: () => stcoBox,
    stdpBox: () => stdpBox,
    sterBox: () => sterBox,
    sthdBox: () => sthdBox,
    stppSampleEntry: () => stppSampleEntry,
    strdBox: () => strdBox,
    striBox: () => striBox,
    strkBox: () => strkBox,
    stsaSampleGroupEntry: () => stsaSampleGroupEntry,
    stscBox: () => stscBox,
    stsdBox: () => stsdBox,
    stsgBox: () => stsgBox,
    stshBox: () => stshBox,
    stssBox: () => stssBox,
    stszBox: () => stszBox,
    sttsBox: () => sttsBox,
    stviBox: () => stviBox,
    stxtSampleEntry: () => stxtSampleEntry,
    stypBox: () => stypBox,
    stz2Box: () => stz2Box,
    subsBox: () => subsBox,
    syncSampleGroupEntry: () => syncSampleGroupEntry,
    taicBox: () => taicBox,
    taptBox: () => taptBox,
    teleSampleGroupEntry: () => teleSampleGroupEntry,
    tencBox: () => tencBox,
    tfdtBox: () => tfdtBox,
    tfhdBox: () => tfhdBox,
    tfraBox: () => tfraBox,
    tkhdBox: () => tkhdBox,
    tmaxBox: () => tmaxBox,
    tminBox: () => tminBox,
    totlBox: () => totlBox,
    tpayBox: () => tpayBox,
    tpylBox: () => tpylBox,
    trafBox: () => trafBox,
    trakBox: () => trakBox,
    trefBox: () => trefBox,
    trepBox: () => trepBox,
    trexBox: () => trexBox,
    trgrBox: () => trgrBox,
    trpyBox: () => trpyBox,
    trunBox: () => trunBox,
    tsasSampleGroupEntry: () => tsasSampleGroupEntry,
    tsclSampleGroupEntry: () => tsclSampleGroupEntry,
    tselBox: () => tselBox,
    tsynBox: () => tsynBox,
    tx3gSampleEntry: () => tx3gSampleEntry,
    txtcBox: () => txtcBox,
    tycoBox: () => tycoBox,
    udesBox: () => udesBox,
    udtaBox: () => udtaBox,
    uncCBox: () => uncCBox,
    uncvSampleEntry: () => uncvSampleEntry,
    urlBox: () => urlBox,
    urnBox: () => urnBox,
    viprSampleGroupEntry: () => viprSampleGroupEntry,
    vmhdBox: () => vmhdBox,
    vp08SampleEntry: () => vp08SampleEntry,
    vp09SampleEntry: () => vp09SampleEntry,
    vpcCBox: () => vpcCBox,
    vttCBox: () => vttCBox,
    vttcBox: () => vttcBox,
    vvc1SampleEntry: () => vvc1SampleEntry,
    vvcCBox: () => vvcCBox,
    vvcNSampleEntry: () => vvcNSampleEntry,
    vvi1SampleEntry: () => vvi1SampleEntry,
    vvnCBox: () => vvnCBox,
    vvs1SampleEntry: () => vvs1SampleEntry,
    waveBox: () => waveBox,
    wbbrBox: () => wbbrBox,
    wvttSampleEntry: () => wvttSampleEntry,
    xmlBox: () => xmlBox
  });
  var BoxParser = registerBoxes(all_boxes_exports);
  registerDescriptors(descriptor_exports);

  // src/muxer/muxer-core.mjs
  var MAX_BYTES = 300 * 1024 * 1024;
  function extractTrack(sourceBuffer, kind) {
    return new Promise((resolve, reject) => {
      const file = createFile();
      const samples = [];
      let expectedSamples = 0;
      let resolved = false;
      const timeout = setTimeout(() => reject(new Error(`Couldn’t read the ${kind} track.`)), 15e3);
      file.onError = (error) => {
        clearTimeout(timeout);
        reject(new Error(String(error)));
      };
      file.onReady = (info) => {
        const track = info.tracks.find((item) => kind === "video" ? item.video : item.audio);
        if (!track || !track.nb_samples) {
          clearTimeout(timeout);
          return reject(new Error(`Missing ${kind} track`));
        }
        expectedSamples = track.nb_samples;
        const sourceTrack = file.getTrackById(track.id);
        const sampleEntry = sourceTrack.mdia.minf.stbl.stsd.entries[0];
        file.onSamples = (id, user, batch) => {
          samples.push(...batch);
          if (!resolved && samples.length >= expectedSamples) {
            resolved = true;
            clearTimeout(timeout);
            resolve({ track, sampleEntry, samples });
          }
        };
        file.setExtractionOptions(track.id, null, { nbSamples: 1e3, rapAlignment: false });
        file.start();
      };
      sourceBuffer.fileStart = 0;
      file.appendBuffer(sourceBuffer);
      file.flush();
    });
  }
  function getMediaDuration(source) {
    const firstDts = source.samples.reduce((value, sample) => Math.min(value, sample.dts), Infinity);
    return source.samples.reduce((value, sample) => Math.max(value, sample.dts + sample.duration), 0) - firstDts;
  }
  function addOutputTrack(output, source, id, movieTimescale) {
    const { track, sampleEntry } = source;
    const isVideo = Boolean(track.video);
    const mediaDuration = getMediaDuration(source);
    return output.addTrack({
      id,
      type: sampleEntry.type,
      timescale: track.timescale,
      duration: Math.round(mediaDuration * movieTimescale / track.timescale),
      media_duration: mediaDuration,
      width: track.video?.width,
      height: track.video?.height,
      hdlr: isVideo ? "vide" : "soun",
      language: track.language || "und",
      channel_count: track.audio?.channel_count,
      samplerate: track.audio?.sample_rate,
      samplesize: track.audio?.sample_size,
      description_boxes: sampleEntry.boxes
    });
  }
  function addCopiedSample(output, trackId, sample) {
    output.addSample(trackId, sample.data, {
      duration: sample.duration,
      cts: sample.cts,
      dts: sample.dts,
      is_sync: sample.is_sync,
      is_leading: sample.is_leading,
      depends_on: sample.depends_on,
      is_depended_on: sample.is_depended_on,
      has_redundancy: sample.has_redundancy,
      degradation_priority: sample.degradation_priority,
      subsamples: sample.subsamples
    });
  }
  function runLengthEncode(values) {
    const counts = [];
    const entries = [];
    for (const value of values) {
      if (entries.at(-1) === value) counts[counts.length - 1]++;
      else {
        entries.push(value);
        counts.push(1);
      }
    }
    return { counts, entries };
  }
  function getMediaChunks(trackId, samples, targetDuration = 1) {
    const chunks = [];
    let start2 = 0;
    let startTime = samples[0].dts / samples[0].timescale;
    for (let index = 1; index < samples.length; index++) {
      const time = samples[index].dts / samples[index].timescale;
      if (time - startTime < targetDuration) continue;
      chunks.push({ trackId, start: start2, end: index - 1, time: startTime });
      start2 = index;
      startTime = time;
    }
    chunks.push({ trackId, start: start2, end: samples.length - 1, time: startTime });
    return chunks;
  }
  function configureSampleTable(output, track, chunks) {
    const stbl = output.getTrackById(track.id).mdia.minf.stbl;
    const durations = runLengthEncode(track.samples.map((sample) => sample.duration));
    stbl.stts.sample_counts = durations.counts;
    stbl.stts.sample_deltas = durations.entries;
    stbl.stsz.sample_size = 0;
    stbl.stsz.sample_sizes = track.samples.map((sample) => sample.data.byteLength);
    stbl.stsc.first_chunk = [];
    stbl.stsc.samples_per_chunk = [];
    stbl.stsc.sample_description_index = [];
    let previousSampleCount = -1;
    chunks.forEach((chunk, index) => {
      const sampleCount = chunk.end - chunk.start + 1;
      if (sampleCount === previousSampleCount) return;
      stbl.stsc.first_chunk.push(index + 1);
      stbl.stsc.samples_per_chunk.push(sampleCount);
      stbl.stsc.sample_description_index.push(1);
      previousSampleCount = sampleCount;
    });
    const syncSamples = track.samples.flatMap((sample, index) => sample.is_sync ? [index + 1] : []);
    if (syncSamples.length && syncSamples.length !== track.samples.length) {
      const stss = stbl.addBox(new BoxParser.box.stss());
      stss.sample_numbers = syncSamples;
    }
    const compositionOffsets = track.samples.map((sample) => sample.cts - sample.dts);
    if (compositionOffsets.some(Boolean)) {
      const values = runLengthEncode(compositionOffsets);
      const ctts = stbl.addBox(new BoxParser.box.ctts());
      ctts.version = compositionOffsets.some((offset) => offset < 0) ? 1 : 0;
      ctts.sample_counts = values.counts;
      ctts.sample_offsets = values.entries;
    }
    stbl.stco.chunk_offsets = chunks.map(() => 0);
  }
  function createFlatMediaBlob(output, tracks) {
    output.boxes = output.boxes.filter((box) => box.type !== "moof" && box.type !== "mdat");
    output.moov.boxes = output.moov.boxes.filter((box) => box.type !== "mvex");
    delete output.moov.mvex;
    const tracksById = new Map(tracks.map((track) => [track.id, track]));
    const chunks = tracks.flatMap((track) => getMediaChunks(track.id, track.samples)).sort((a, b) => a.time - b.time || a.trackId - b.trackId);
    const chunksByTrack = new Map(tracks.map((track) => [track.id, []]));
    let mediaSize = 0;
    for (const chunk of chunks) {
      chunk.dataOffset = mediaSize;
      chunksByTrack.get(chunk.trackId).push(chunk);
      const samples = tracksById.get(chunk.trackId).samples;
      for (let index = chunk.start; index <= chunk.end; index++)
        mediaSize += samples[index].data.byteLength;
    }
    const mediaData = new Uint8Array(mediaSize);
    let mediaOffset = 0;
    for (const chunk of chunks) {
      const samples = tracksById.get(chunk.trackId).samples;
      for (let index = chunk.start; index <= chunk.end; index++) {
        mediaData.set(samples[index].data, mediaOffset);
        mediaOffset += samples[index].data.byteLength;
      }
    }
    for (const track of tracks) configureSampleTable(output, track, chunksByTrack.get(track.id));
    const mediaDataStart = output.getBuffer().buffer.byteLength + 8;
    for (const track of tracks) {
      const stco = output.getTrackById(track.id).mdia.minf.stbl.stco;
      stco.chunk_offsets = chunksByTrack.get(track.id).map((chunk) => mediaDataStart + chunk.dataOffset);
    }
    output.moofs = [];
    output.mdats = [];
    const mdat = new BoxParser.box.mdat();
    mdat.data = mediaData;
    output.addBox(mdat);
    return new Blob([output.getBuffer().buffer], { type: "video/mp4" });
  }
  async function fetchTrack(url, request) {
    const response = await request(url, { credentials: "omit", signal: AbortSignal.timeout(12e4) });
    if (!response.ok) throw new Error(`Media download failed (${response.status})`);
    if (Number(response.headers.get("content-length")) > MAX_BYTES)
      throw new Error("This video track is too large to assemble in the browser.");
    return response;
  }
  async function downloadTrack(response, reportProgress) {
    const total = Number(response.headers.get("content-length") || 0);
    if (!response.body) {
      const buffer = await response.arrayBuffer();
      if (buffer.byteLength > MAX_BYTES)
        throw new Error("This video track is too large to assemble in the browser.");
      reportProgress(buffer.byteLength, total || buffer.byteLength, true);
      return buffer;
    }
    const reader = response.body.getReader();
    const chunks = [];
    let loaded = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      loaded += value.byteLength;
      if (loaded > MAX_BYTES) {
        await reader.cancel();
        throw new Error("This video track is too large to assemble in the browser.");
      }
      reportProgress(loaded, total, false);
    }
    const data = new Uint8Array(loaded);
    let offset = 0;
    for (const chunk of chunks) {
      data.set(chunk, offset);
      offset += chunk.byteLength;
    }
    reportProgress(loaded, total || loaded, true);
    return data.buffer;
  }
  async function createMuxedBlob(videoUrl, audioUrl, reportProgress, request = fetch) {
    const [videoResponse, audioResponse] = await Promise.all([
      fetchTrack(videoUrl, request),
      audioUrl ? fetchTrack(audioUrl, request) : Promise.resolve(null)
    ]);
    const responses = [videoResponse, audioResponse].filter(Boolean);
    const downloads = responses.map((response) => ({
      loaded: 0,
      total: Number(response.headers.get("content-length") || 0),
      complete: false
    }));
    let lastDownloadPercent = -1;
    const updateDownloadProgress = () => {
      const hasAllTotals = downloads.every((download) => download.total > 0);
      const fraction = hasAllTotals ? downloads.reduce((sum, download) => sum + download.loaded, 0) / downloads.reduce((sum, download) => sum + download.total, 0) : downloads.filter((download) => download.complete).length / downloads.length;
      const percent = Math.min(90, Math.round(fraction * 90));
      if (percent === lastDownloadPercent) return;
      lastDownloadPercent = percent;
      reportProgress("Downloading", percent);
    };
    reportProgress("Downloading", 0);
    const buffers = await Promise.all(
      responses.map(
        (response, index) => downloadTrack(response, (loaded, total, complete) => {
          downloads[index] = { loaded, total, complete };
          updateDownloadProgress();
        })
      )
    );
    const [videoBuffer, audioBuffer = null] = buffers;
    reportProgress("Muxing", 92);
    const videoSource = await extractTrack(videoBuffer, "video");
    const audioSource = audioBuffer ? await extractTrack(audioBuffer, "audio") : null;
    const output = createFile();
    const movieTimescale = videoSource.track.timescale;
    const videoId = addOutputTrack(output, videoSource, 1, movieTimescale);
    const audioId = audioSource ? addOutputTrack(output, audioSource, 2, movieTimescale) : null;
    for (const sample of videoSource.samples) addCopiedSample(output, videoId, sample);
    if (audioSource) {
      for (const sample of audioSource.samples) addCopiedSample(output, audioId, sample);
    }
    const tracks = [{ id: videoId, samples: videoSource.samples }];
    if (audioSource) tracks.push({ id: audioId, samples: audioSource.samples });
    reportProgress("Finalizing", 98);
    const blob = createFlatMediaBlob(output, tracks);
    reportProgress("Complete", 100);
    return blob;
  }

  // src/userscript/runtime.mjs
  var MAX_BYTES2 = 300 * 1024 * 1024;
  function createUserscriptRuntime({ version, allowed, assemble, api }) {
    function fetchMedia(url) {
      if (!allowed(url)) return Promise.reject(new Error("Unsupported media source."));
      return new Promise((resolve, reject) => {
        let request;
        let settled = false;
        const finish = (error, response) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (error) reject(error);
          else resolve(response);
        };
        const abort = (message) => {
          finish(new Error(message));
          request?.abort();
        };
        const timer = setTimeout(() => abort("Media download timed out."), 12e4);
        try {
          request = api.request({
            method: "GET",
            url,
            anonymous: true,
            responseType: "arraybuffer",
            timeout: 12e4,
            onprogress: (event) => {
              if (event.loaded > MAX_BYTES2 || event.total > MAX_BYTES2)
                abort("This media track is too large. Choose a smaller version.");
            },
            onload: (response) => {
              if (response.finalUrl && !allowed(response.finalUrl)) {
                finish(new Error("Unsupported media redirect."));
                return;
              }
              if (response.status < 200 || response.status >= 300) {
                finish(new Error(`Media download failed (${response.status}).`));
                return;
              }
              const buffer = response.response;
              if (Object.prototype.toString.call(buffer) !== "[object ArrayBuffer]" || buffer.byteLength > MAX_BYTES2) {
                finish(new Error("This media track is too large or could not be read."));
                return;
              }
              finish(
                null,
                new Response(buffer, { headers: { "Content-Length": String(buffer.byteLength) } })
              );
            },
            onerror: () => finish(
              new Error("Media download failed. Check the userscript manager’s site permissions.")
            ),
            ontimeout: () => finish(new Error("Media download timed out.")),
            onabort: () => finish(new Error("Media download canceled."))
          });
        } catch (error) {
          finish(error);
        }
      });
    }
    async function download({ url, filename, saveAs, assembled }) {
      const localBlob = assembled === true && typeof url === "string" && url.startsWith(`blob:${location.origin}/`) && /^blob:https:\/\/(?:www\.)?instagram\.com\/[a-f\d-]{36}$/i.test(url);
      if (!allowed(url) && !localBlob) return { ok: false, error: "Unsupported download URL." };
      const name = String(filename || "instagram-media").replace(/[^a-zA-Z0-9._-]/g, "_").replace(/^\.+/, "").slice(0, 160) || "instagram-media";
      if (localBlob) {
        const link = document.createElement("a");
        link.href = url;
        link.download = name;
        link.hidden = true;
        document.body.append(link);
        link.click();
        link.remove();
        return { ok: true };
      }
      return new Promise((resolve) => {
        let settled = false;
        const finish = (result) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(result);
          }
        };
        const timer = setTimeout(
          () => finish({
            ok: false,
            error: "The download manager did not finish. Check its downloads before retrying."
          }),
          18e4
        );
        try {
          api.download({
            url,
            name,
            saveAs: saveAs !== false,
            conflictAction: "uniquify",
            onload: () => finish({ ok: true }),
            onerror: (error) => finish({
              ok: false,
              error: error?.error === "not_enabled" ? "Enable downloads in your userscript manager settings." : `Download failed${error?.error ? ` (${error.error})` : ""}. Check the userscript manager’s download settings.`
            }),
            ontimeout: () => finish({ ok: false, error: "Download timed out." })
          });
        } catch (error) {
          finish({ ok: false, error: error.message });
        }
      });
    }
    return {
      runtime: { version, download },
      assembler: {
        assemble: (item, progress) => {
          if (!allowed(item.url) || item.audioUrl && !allowed(item.audioUrl))
            throw new Error("Unsupported media source.");
          return assemble(item.url, item.audioUrl || null, progress, fetchMedia);
        }
      }
    };
  }

  // userscript-entry.js
  if (window.top === window.self && /^https:\/\/(?:www\.)?instagram\.com$/.test(location.origin)) {
    let mount = function() {
      if (document.getElementById("instaaudio-tools")) return;
      const globalThis = {};
      const gsap = import_gsap_min.default.gsap || import_gsap_min.default.default || import_gsap_min.default;
      globalThis.InstaAudioDownloadCore = (() => {
        "use strict";
        function allowed(url) {
          try {
            const value = new URL(url);
            return value.protocol === "https:" && !value.username && !value.password && ["instagram.com", "cdninstagram.com", "fbcdn.net"].some(
              (domain) => value.hostname === domain || value.hostname.endsWith(`.${domain}`)
            );
          } catch {
            return false;
          }
        }
        function shortcodeID(code) {
          if (!/^[A-Za-z0-9_-]{1,16}$/.test(code)) return "";
          const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
          let value = 0n;
          for (const letter of code) value = value * 64n + BigInt(alphabet.indexOf(letter));
          return value.toString();
        }
        function baseID(value) {
          return String(value || "").split("_")[0];
        }
        function sameURL(a, b) {
          try {
            const first = new URL(a), second = new URL(b);
            return first.hostname === second.hostname && first.pathname === second.pathname;
          } catch {
            return false;
          }
        }
        function dedupe(items) {
          const result = /* @__PURE__ */ new Map();
          for (const item of items) {
            if (!allowed(item.url) || item.audioUrl && !allowed(item.audioUrl)) continue;
            const key = `${item.mode || "direct"}:${item.url}:${item.audioUrl || ""}`;
            const previous = result.get(key);
            if (!previous || item.width * item.height > previous.width * previous.height)
              result.set(key, item);
          }
          return [...result.values()].sort(
            (a, b) => b.width * b.height - a.width * a.height || (a.mode === "direct" ? 0 : 1) - (b.mode === "direct" ? 0 : 1) || (b.bandwidth || 0) - (a.bandwidth || 0)
          );
        }
        function dimension(value) {
          return Math.min(2e4, Math.max(0, Number(value) || 0));
        }
        function direct(items, kind) {
          return (Array.isArray(items) ? items : []).slice(0, 40).map((item) => ({
            kind,
            mode: "direct",
            url: item.url || item.src || item.progressive_url,
            width: dimension(item.width || item.config_width || item.metadata?.width),
            height: dimension(item.height || item.config_height || item.metadata?.height)
          })).filter((item) => allowed(item.url));
        }
        function dashVersions(manifest, hasAudio) {
          if (typeof manifest !== "string" || manifest.length > 2 * 1024 * 1024) return [];
          const xml = new DOMParser().parseFromString(manifest, "application/xml");
          if (xml.querySelector("parsererror") || xml.getElementsByTagNameNS("*", "ContentProtection").length)
            return [];
          const representations = [...xml.getElementsByTagNameNS("*", "Representation")].map((item) => {
            const parent = item.parentElement;
            const get = (key) => item.getAttribute(key) || parent?.getAttribute(key) || "";
            const base = item.getElementsByTagNameNS("*", "BaseURL")[0];
            return {
              url: base?.textContent.trim(),
              mime: get("mimeType"),
              codec: get("codecs"),
              width: dimension(get("width")),
              height: dimension(get("height")),
              bandwidth: Number(get("bandwidth") || get("FBAvgBitrate")) || 0
            };
          }).filter((item) => allowed(item.url));
          const audio = representations.filter((item) => item.mime === "audio/mp4").sort((a, b) => b.bandwidth - a.bandwidth)[0];
          if (!audio && hasAudio !== false) return [];
          return representations.filter((item) => item.mime === "video/mp4").map((item) => ({
            ...item,
            mode: "dash",
            kind: "video",
            audioUrl: audio?.url || null,
            audioCodec: audio?.codec || ""
          }));
        }
        function media(node, inherited = {}) {
          if (!node || typeof node !== "object") return null;
          const images = direct(node.image_versions2?.candidates || node.display_resources, "image");
          if (allowed(node.display_url))
            images.push({
              kind: "image",
              mode: "direct",
              url: node.display_url,
              width: dimension(node.dimensions?.width),
              height: dimension(node.dimensions?.height)
            });
          const videos = direct(node.video_versions, "video");
          if (allowed(node.video_url))
            videos.push({
              kind: "video",
              mode: "direct",
              url: node.video_url,
              width: dimension(node.dimensions?.width || node.original_width),
              height: dimension(node.dimensions?.height || node.original_height)
            });
          const delivery = node.videoDeliveryResponseFragment?.videoDeliveryResponseResult || node.video_delivery_response || node.videoDeliveryResponseResult;
          videos.push(...direct(delivery?.progressive_urls || node.progressive_urls, "video"));
          const manifest = node.video_dash_manifest || node.dash_manifest || delivery?.dash_manifest || delivery?.dash_manifest_xml_string;
          const dash = dashVersions(manifest, node.has_audio);
          const kind = Number(node.media_type) === 2 || node.is_video === true || /GraphVideo$/i.test(node.__typename || "") || Number(node.video_duration) > 0 || node.product_type === "clips" || videos.length || dash.length || delivery || manifest ? "video" : "image";
          const variants = dedupe(kind === "video" ? [...videos, ...dash] : images);
          if (!variants.length && !(kind === "video" && (node.pk || node.id || node.code || node.shortcode)))
            return null;
          return {
            id: String(node.pk || node.id || ""),
            code: String(node.code || node.shortcode || inherited.code || ""),
            kind,
            poster: dedupe(images)[0]?.url || "",
            variants
          };
        }
        function post(node) {
          if (!node || typeof node !== "object") return null;
          const code = String(node.code || node.shortcode || "");
          const children = node.carousel_media || node.edge_sidecar_to_children?.edges?.map((edge) => edge.node);
          const items = Array.isArray(children) ? children.slice(0, 40).map((child) => media(child, { code })).filter(Boolean) : [media(node)].filter(Boolean);
          if (!items.length) return null;
          const expectedCount = Array.isArray(children) ? children.length : 1;
          return {
            id: String(node.pk || node.id || ""),
            code,
            username: String(node.user?.username || node.owner?.username || ""),
            expectedCount,
            incomplete: items.length !== expectedCount || items.some((item) => !item.variants.length),
            items
          };
        }
        function walk(root, visit, { limit = 12e3, depth = 15 } = {}) {
          const stack = [{ value: root, depth: 0 }], seen = /* @__PURE__ */ new Set();
          while (stack.length && seen.size < limit) {
            const current = stack.pop(), value = current.value;
            if (!value || typeof value !== "object" || seen.has(value) || current.depth > depth || value.nodeType || value === globalThis)
              continue;
            seen.add(value);
            if (visit(value) === false) continue;
            let entries;
            try {
              entries = Object.entries(value);
            } catch {
              continue;
            }
            for (const [key, child] of entries.slice(0, 1e3)) {
              if (["return", "sibling", "alternate", "stateNode", "_owner", "ref"].includes(key))
                continue;
              if (child && typeof child === "object")
                stack.push({ value: child, depth: current.depth + 1 });
            }
          }
        }
        function collect(root) {
          const results = [];
          walk(root, (node) => {
            const result = post(node);
            if (result) {
              results.push(result);
              return false;
            }
          });
          return results;
        }
        function matches(post2, context) {
          return Boolean(
            context.code && post2.code === context.code || context.id && baseID(post2.id) === baseID(context.id) || post2.items.some(
              (item) => context.id && baseID(item.id) === baseID(context.id) || context.poster && sameURL(item.poster, context.poster) || item.variants.some((variant) => sameURL(variant.url, context.src))
            )
          );
        }
        return {
          allowed,
          shortcodeID,
          baseID,
          sameURL,
          direct,
          dedupe,
          dashVersions,
          media,
          post,
          walk,
          collect,
          matches
        };
      })();
      const adapters = createUserscriptRuntime({ version: "1.0.0", allowed: globalThis.InstaAudioDownloadCore.allowed, assemble: createMuxedBlob, api: { download: GM_download, request: GM_xmlhttpRequest } });
      globalThis.InstaAudioRuntime = adapters.runtime;
      globalThis.InstaAudioAssembler = adapters.assembler;
      globalThis.InstaAudioStyles = (() => {
        const css = String.raw;
        return {
          dialog: css`
      :host {
        all: initial;
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 2147483646;
        direction: ltr;
        color: var(--ia-text);
        font:
          14px/1.45 -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          Helvetica,
          Arial,
          sans-serif;
        color-scheme: var(--ia-scheme);
      }
      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }
      button,
      input {
        font: inherit;
      }
      button {
        cursor: pointer;
      }
      button,
      summary {
        -webkit-tap-highlight-color: transparent;
      }
      button {
        color: inherit;
      }
      button:disabled {
        cursor: default;
        opacity: 0.5;
      }
      svg {
        display: block;
        flex-shrink: 0;
      }
      h2,
      p {
        margin: 0;
      }
      button:focus-visible,
      summary:focus-visible,
      input:focus-visible {
        outline: 2px solid var(--ia-accent);
        outline-offset: 4px;
      }
      .badge {
        pointer-events: none;
        position: fixed;
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: #0009;
        color: #fff;
        transition:
          opacity 0.15s,
          background 0.15s;
        opacity: 0;
      }
      .badge:hover {
        background: #000c;
      }
      .badge.revealed,
      .badge:focus-visible,
      .badge.profile {
        opacity: 1;
        pointer-events: auto;
      }
      .badge.profile {
        width: 30px;
        height: 30px;
        background: var(--ia-surface);
        color: var(--ia-text);
        border: 1px solid var(--ia-line);
        box-shadow: 0 1px 5px #0002;
      }
      .badge.profile:hover {
        background: var(--ia-hover);
      }
      dialog {
        pointer-events: auto;
        position: fixed;
        inset: 0;
        margin: auto;
        width: min(400px, calc(100vw - 32px));
        max-height: min(90dvh, 900px);
        padding: 0;
        overflow: auto;
        border: 0;
        border-radius: 16px;
        background: var(--ia-surface);
        color: var(--ia-text);
        font: inherit;
        direction: ltr;
        box-shadow: 0 20px 90px #0003;
        scrollbar-width: thin;
      }
      dialog::backdrop {
        background: #000a;
        animation: ia-backdrop 0.2s ease-out;
      }
      dialog.profile-dialog {
        width: min(480px, calc(100vw - 32px));
      }
      .dialog-header {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        min-height: 60px;
        padding: 16px 56px;
        border-bottom: 1px solid var(--ia-line);
      }
      .dialog-header h2 {
        font-size: 16px;
        font-weight: 600;
        line-height: 24px;
        text-align: center;
      }
      .header-copy {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
      }
      .header-subtitle {
        font-size: 12px;
        color: var(--ia-muted);
      }
      .icon-button {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: var(--ia-text);
      }
      .icon-button:hover {
        background: var(--ia-hover);
      }
      .close {
        position: absolute;
        right: 12px;
        top: 12px;
      }

      .row-copy {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .section {
        padding: 20px 24px;
      }
      .speed-options {
        display: flex;
        gap: 4px;
        border-radius: 9px;
        padding: 4px;
        background: var(--ia-soft);
      }
      .speed-option {
        position: relative;
        flex: 1;
        cursor: pointer;
      }
      .speed-option span {
        display: block;
        text-align: center;
        font-size: 12px;
        padding: 7px 1px;
        border-radius: 6px;
        color: var(--ia-muted);
      }
      .speed-option input:checked + span {
        background: var(--ia-surface);
        color: var(--ia-text);
        box-shadow: 0 1px 3px #0002;
      }
      .speed-option:has(input:focus-visible) {
        outline: 2px solid var(--ia-accent);
        border-radius: 5px;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      .quality-heading {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        font-size: 13px;
        font-weight: 500;
      }
      .quality-count {
        font-size: 12px;
        color: var(--ia-muted);
        font-weight: 400;
      }
      .quality-options {
        display: grid;
        gap: 8px;
        max-height: 280px;
        overflow: auto;
      }
      .quality-option {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 68px;
        padding: 12px 16px;
        border: 1px solid var(--ia-line);
        border-radius: 10px;
        cursor: pointer;
      }
      .quality-option:hover {
        background: var(--ia-hover);
      }
      .quality-option:has(input:checked) {
        border-color: var(--ia-accent);
        background: var(--ia-selection);
      }
      .quality-option:has(input:focus-visible) {
        outline: 2px solid var(--ia-accent);
        outline-offset: 2px;
      }
      .quality-name {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: 600;
      }
      .quality-details {
        font-size: 12px;
        color: var(--ia-muted);
        margin-top: 3px;
        font-variant-numeric: tabular-nums;
      }
      .quality-tag {
        font-size: 11px;
        font-weight: 500;
        color: var(--ia-accentText);
        border: 1px solid color-mix(in srgb, var(--ia-accent) 35%, transparent);
        border-radius: 4px;
        padding: 1px 5px;
      }
      .selection {
        width: 19px;
        height: 19px;
        flex: none;
        display: grid;
        place-items: center;
        border: 1.5px solid var(--ia-muted);
        border-radius: 50%;
        margin-left: auto;
        color: transparent;
      }
      .selection svg {
        width: 12px;
        height: 12px;
      }
      .quality-option input:checked ~ .selection {
        border-color: var(--ia-accent);
        background: var(--ia-accent);
        color: #fff;
      }
      .download-footer {
        padding: 0 24px 24px;
      }
      .primary {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        min-height: 44px;
        padding: 10px 16px;
        border: 0;
        border-radius: 8px;
        background: var(--ia-accent);
        color: #fff;
        font-size: 14px;
        font-weight: 600;
      }
      .primary:hover {
        filter: brightness(1.08);
      }
      .primary:active {
        opacity: 0.8;
      }
      .status {
        font-size: 12px;
        color: var(--ia-muted);
        line-height: 1.5;
        margin-top: 10px;
      }
      .status:empty {
        display: none;
      }
      .context-actions {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 8px 24px 16px;
        border-top: 1px solid var(--ia-line);
        color: var(--ia-muted);
        font-size: 12px;
      }
      .album-switcher {
        display: flex;
        gap: 6px;
        overflow: auto;
        padding: 16px 24px 0;
        scrollbar-width: thin;
      }
      .album-tab {
        flex: none;
        min-height: 32px;
        padding: 6px 11px;
        border: 1px solid var(--ia-line);
        border-radius: 7px;
        background: transparent;
        color: var(--ia-muted);
        font-size: 12px;
      }
      .album-tab[aria-selected='true'] {
        background: var(--ia-soft);
        color: var(--ia-text);
        border-color: var(--ia-text);
      }
      .secondary-download {
        width: 100%;
        min-height: 38px;
        margin-top: 10px;
        padding: 8px;
        border: 1px solid var(--ia-line);
        border-radius: 8px;
        background: transparent;
        color: var(--ia-text);
        font-size: 13px;
        font-weight: 500;
      }
      .secondary-download:hover {
        background: var(--ia-hover);
      }
      .availability-note {
        padding: 12px 24px 0;
        color: var(--ia-muted);
        font-size: 12px;
      }
      .text-action,
      .context-speed summary {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 32px;
        padding: 4px 0;
        border: 0;
        background: transparent;
        font: inherit;
        color: inherit;
        cursor: pointer;
        text-align: left;
      }
      .text-action:hover,
      .context-speed summary:hover {
        color: var(--ia-text);
      }
      .context-speed summary {
        list-style: none;
      }
      .context-speed summary::-webkit-details-marker {
        display: none;
      }
      .context-speed[open] .speed-options {
        margin-top: 6px;
      }
      .preview-stage {
        background: #000;
        display: grid;
        place-items: center;
        overflow: hidden;
      }
      .preview {
        display: block;
        width: 100%;
        height: auto;
        max-height: 52dvh;
        object-fit: contain;
        cursor: zoom-in;
      }
      .preview.zoomed {
        width: 200%;
        max-width: none;
        max-height: none;
        cursor: zoom-out;
      }
      .preview-stage:has(.zoomed) {
        display: block;
        max-height: 60dvh;
        overflow: auto;
      }
      .profile-controls {
        padding: 20px 24px 22px;
      }
      .quality-picker {
        position: relative;
        margin-bottom: 14px;
      }
      .quality-picker summary {
        list-style: none;
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        min-height: 32px;
        font-size: 13px;
      }
      .quality-picker summary::-webkit-details-marker {
        display: none;
      }
      .quality-picker summary .picker-label {
        flex: 1;
      }
      .quality-picker summary .picker-resolution {
        color: var(--ia-muted);
        font-size: 12px;
      }
      .quality-picker[open] summary {
        margin-bottom: 12px;
      }
      .quality-picker[open] summary > .picker-chevron {
        transform: rotate(180deg);
      }
      .empty {
        padding: 30px 28px;
        text-align: center;
      }
      .empty-symbol {
        display: grid;
        place-items: center;
        width: 52px;
        height: 52px;
        margin: 0 auto 15px;
        border: 1px solid var(--ia-line);
        border-radius: 50%;
      }
      .empty h3 {
        margin: 0 0 7px;
        font-size: 16px;
        font-weight: 600;
      }
      .empty p {
        font-size: 13px;
        color: var(--ia-muted);
        line-height: 1.65;
      }
      .empty .secondary {
        margin-top: 20px;
        border: 0;
        background: transparent;
        color: var(--ia-accent);
        font-weight: 600;
        padding: 8px;
      }
      .toast {
        pointer-events: auto;
        position: absolute;
        bottom: 156px;
        right: 24px;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: min(340px, calc(100vw - 32px));
        padding: 13px 16px;
        border: 1px solid var(--ia-line);
        border-radius: 10px;
        background: var(--ia-surface);
        color: var(--ia-text);
        box-shadow: 0 4px 20px #0002;
        font-size: 13px;
      }
      @keyframes ia-backdrop {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @media (hover: none) {
        .badge {
          opacity: 1;
          pointer-events: auto;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation: none !important;
          transition: none !important;
        }
      }
      @media (max-width: 600px) {
        .toast {
          bottom: 136px;
          right: 12px;
        }
        .section {
          padding: 20px;
        }
        .download-footer {
          padding: 0 20px 20px;
        }
        .profile-controls {
          padding: 16px 20px 20px;
        }
      }

      .extension-credit {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 24px;
        border-top: 1px solid var(--ia-line);
        font-size: 11px;
        line-height: 16px;
        color: var(--ia-muted);
        font-variant-numeric: tabular-nums;
      }
      .extension-credit a {
        color: inherit;
        text-decoration: none;
      }
      .extension-credit a:hover {
        color: var(--ia-text);
        text-decoration: underline;
      }
    `,
          inline: css`
      :host {
        display: inline-flex !important;
        flex: 0 0 32px;
        align-self: center;
        vertical-align: middle;
        width: 32px;
        height: 32px;
        margin: 0 4px;
        line-height: 1;
        color: var(--ia-text);
        direction: ltr;
      }
      * {
        box-sizing: border-box;
      }
      .native-download {
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: inherit;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      .native-download:hover {
        opacity: 0.7;
      }
      .native-download:active {
        opacity: 0.5;
      }
      .native-download:focus-visible {
        outline: 2px solid var(--ia-accent);
        outline-offset: 2px;
      }
      svg {
        display: block;
        pointer-events: none;
      }
      :host([data-instaaudio-download='story']) {
        color: #fff;
      }
    `
        };
      })();
      ;
      globalThis.InstaAudioUI = (() => {
        "use strict";
        const paths = {
          download: ["M12 3v12", "m7 10 5 5 5-5", "M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"],
          expand: ["M8 3H3v5", "M16 3h5v5", "M21 16v5h-5", "M8 21H3v-5"],
          close: ["m6 6 12 12", "M18 6 6 18"],
          down: ["m6 9 6 6 6-6"],
          check: ["m5 12 4 4L19 6"],
          link: [
            "M10 13a5 5 0 0 0 7 .2l3-3a5 5 0 0 0-7-7l-2 2",
            "M14 11a5 5 0 0 0-7-.2l-3 3a5 5 0 0 0 7 7l2-2"
          ],
          repeat: [
            "m17 2 4 4-4 4",
            "M3 11V9a3 3 0 0 1 3-3h15",
            "m7 22-4-4 4-4",
            "M21 13v2a3 3 0 0 1-3 3H3"
          ],
          photo: [
            "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z",
            "m3 16 5-5 6 6 3-3 4 4",
            "M16 7h.01"
          ],
          speed: [
            "M4.2 19a10 10 0 1 1 15.6 0",
            "m12 13 4-5",
            "M7 16h.01",
            "M6 10h.01",
            "M10 6h.01",
            "M17 15h.01"
          ],
          info: ["M12 8h.01", "M12 12v5", "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z"]
        };
        function icon(name, size = 24) {
          const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          for (const [key, value] of Object.entries({
            width: size,
            height: size,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "aria-hidden": "true",
            focusable: "false"
          }))
            svg.setAttribute(key, value);
          for (const d of paths[name] || paths.info) {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", d);
            svg.append(path);
          }
          return svg;
        }
        function cssColor(style, name) {
          const value = style.getPropertyValue(name).trim();
          if (!value) return "";
          if (/^\d+\s*,/.test(value)) return `rgb(${value})`;
          return CSS.supports("color", value) ? value : "";
        }
        function theme(host) {
          const style = getComputedStyle(document.documentElement);
          const body = getComputedStyle(document.body || document.documentElement);
          const color = (name) => cssColor(style, name) || cssColor(body, name);
          const background = color("--ig-primary-background") || body.backgroundColor;
          const hex = background.match(/^#([\da-f]{3}|[\da-f]{6})$/i)?.[1];
          const expanded = hex?.length === 3 ? [...hex].map((part) => part + part).join("") : hex;
          const match = expanded ? [0, 2, 4].map((index) => parseInt(expanded.slice(index, index + 2), 16)) : background.match(/[\d.]+/g)?.map(Number);
          const transparent = !match || match.length > 3 && match[3] === 0;
          const light = transparent ? !matchMedia("(prefers-color-scheme: dark)").matches : match[0] * 0.2126 + match[1] * 0.7152 + match[2] * 0.0722 > 150;
          const colors = {
            surface: color("--ig-elevated-background") || (light ? "#ffffff" : "#262626"),
            text: color("--ig-primary-text") || (light ? "#262626" : "#f5f5f5"),
            muted: color("--ig-secondary-text") || (light ? "#737373" : "#a8a8a8"),
            line: color("--ig-separator") || (light ? "#dbdbdb" : "#3b3b3b"),
            hover: light ? "#f5f5f5" : "#303030",
            accent: color("--ig-primary-button") || "#4a5df9",
            accentText: light ? "#3448d0" : "#afb7ff",
            selection: light ? "#f3f5ff" : "#303247",
            soft: light ? "#efefef" : "#363636",
            scheme: light ? "light" : "dark"
          };
          if (host)
            for (const [key, value] of Object.entries(colors)) {
              if (host.style.getPropertyValue(`--ia-${key}`) !== value)
                host.style.setProperty(`--ia-${key}`, value);
            }
          return colors;
        }
        const motion = gsap.matchMedia();
        let reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        motion.add(
          { reduce: "(prefers-reduced-motion: reduce)", full: "(prefers-reduced-motion: no-preference)" },
          (context) => {
            reduced = context.conditions.reduce;
          }
        );
        function enter(target) {
          gsap.killTweensOf(target);
          gsap.fromTo(
            target,
            { autoAlpha: reduced ? 1 : 0, y: reduced ? 0 : 10, scale: reduced ? 1 : 0.975 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: reduced ? 0 : 0.24,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility"
            }
          );
        }
        function exit(target, done) {
          gsap.killTweensOf(target);
          gsap.to(target, {
            autoAlpha: 0,
            y: reduced ? 0 : 5,
            scale: reduced ? 1 : 0.985,
            duration: reduced ? 0 : 0.14,
            ease: "power2.in",
            onComplete: done
          });
        }
        const { dialog: styles, inline: inlineStyles } = globalThis.InstaAudioStyles;
        return { icon, theme, enter, exit, styles, inlineStyles };
      })();
      ;
      (() => {
        "use strict";
        const cache = /* @__PURE__ */ new Map();
        function probe(url, timeout) {
          if (cache.has(url)) return cache.get(url);
          const result = new Promise((resolve) => {
            const image = new Image();
            let finished = false;
            const finish = (size) => {
              if (finished) return;
              finished = true;
              clearTimeout(timer);
              image.onload = image.onerror = null;
              resolve(size);
              if (!size) cache.delete(url);
            };
            const timer = setTimeout(() => finish(null), timeout);
            image.onload = () => finish(
              image.naturalWidth && image.naturalHeight ? { width: image.naturalWidth, height: image.naturalHeight } : null
            );
            image.onerror = () => finish(null);
            image.referrerPolicy = "no-referrer";
            image.src = url;
          });
          cache.set(url, result);
          while (cache.size > 200) cache.delete(cache.keys().next().value);
          return result;
        }
        async function rank(items, { timeout = 6e3, concurrency = 4 } = {}) {
          const deadline = Date.now() + timeout;
          const results = new Array(items.length);
          let next = 0;
          async function worker() {
            while (next < items.length) {
              const index = next++;
              const item = items[index];
              const remaining = deadline - Date.now();
              const size = remaining > 0 ? await probe(item.url, Math.min(3500, remaining)) : null;
              results[index] = size ? { ...item, ...size, measured: true, available: true } : { ...item, measured: false, available: false };
            }
          }
          await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
          return results.sort(
            (a, b) => Number(b.available) - Number(a.available) || b.width * b.height - a.width * a.height
          );
        }
        globalThis.InstaAudioImageQuality = { rank };
      })();
      ;
      (() => {
        "use strict";
        const records = /* @__PURE__ */ new Set();
        const isAudioPage = () => /\/saved\/audio(?:\/|$)/i.test(location.pathname);
        const PLAY = /^(play|play audio|play audio preview|تشغيل|تشغيل الصوت)$/i;
        const PAUSE = /^(pause|pause audio|pause audio preview|إيقاف مؤقت|إيقاف الصوت مؤقتًا)$/i;
        let selected = null;
        let internalClick = false;
        let pending = null;
        function state(control) {
          const labels = [control, ...control.querySelectorAll("svg, [aria-label], title")].flatMap((node) => [
            node.getAttribute("aria-label"),
            node.getAttribute("title"),
            node.tagName.toLowerCase() === "title" ? node.textContent : null
          ]).filter(Boolean).map((text) => text.trim());
          if (labels.some((label) => PAUSE.test(label))) return "playing";
          if (labels.some((label) => PLAY.test(label))) return "paused";
          return null;
        }
        function sync() {
          document.dispatchEvent(
            new CustomEvent("instaaudio:config:v1", {
              detail: selected && isAudioPage() ? "on" : "off"
            })
          );
          for (const record of records) {
            const active = record === selected;
            record.button.setAttribute("aria-pressed", String(active));
            record.button.title = active ? "Turn off repeat" : "Repeat audio";
            record.button.setAttribute("aria-label", record.button.title);
            record.button.style.color = active ? globalThis.InstaAudioUI.theme().accent : "inherit";
            record.button.style.background = "transparent";
            const mark = record.button.querySelector(".repeat-mark");
            if (mark) mark.style.opacity = active ? "1" : "0";
          }
        }
        function cancel() {
          clearTimeout(pending);
          pending = null;
        }
        function clickPlay(record) {
          internalClick = true;
          try {
            record.control.click();
          } finally {
            internalClick = false;
          }
        }
        function restart(record) {
          if (pending || selected !== record || !record.wanted) return;
          pending = setTimeout(() => {
            pending = null;
            if (selected !== record || !record.wanted || !isAudioPage() || !record.control.isConnected)
              return;
            if (state(record.control) === "paused") {
              record.lastState = "paused";
              clickPlay(record);
            }
          }, 180);
        }
        function findRow(control) {
          let row = control.parentElement;
          for (let depth = 0; row && depth < 7; depth++, row = row.parentElement) {
            const box = row.getBoundingClientRect();
            if (box.height > 180) return null;
            if (/\d+:\d{2}/.test(row.textContent) && box.width > 160) return row;
          }
          return null;
        }
        function mount2(control, row) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "instaaudio-repeat";
          button.append(globalThis.InstaAudioUI.icon("repeat", 18));
          const mark = document.createElement("span");
          mark.className = "repeat-mark";
          mark.style.cssText = "position:absolute;width:3px;height:3px;bottom:1px;left:14.5px;border-radius:50%;background:currentColor;opacity:0;";
          button.append(mark);
          button.setAttribute("aria-pressed", "false");
          button.style.cssText = "position:absolute;z-index:2;width:32px;height:32px;display:grid;place-items:center;padding:0;border:0;border-radius:8px;cursor:pointer;color:inherit;background:transparent;";
          button.addEventListener("focus", () => {
            if (button.matches(":focus-visible"))
              button.style.outline = `2px solid ${globalThis.InstaAudioUI.theme().accent}`;
          });
          button.addEventListener("blur", () => button.style.outline = "");
          const originalPosition = row.style.position;
          const changedPosition = getComputedStyle(row).position === "static";
          if (changedPosition) row.style.position = "relative";
          const record = {
            control,
            row,
            button,
            originalPosition,
            changedPosition,
            lastState: state(control),
            wanted: false
          };
          records.add(record);
          for (const type of ["pointerdown", "mousedown", "keydown"]) {
            button.addEventListener(type, (event) => event.stopPropagation());
          }
          button.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            cancel();
            if (selected === record) {
              record.wanted = false;
              selected = null;
            } else {
              if (selected) selected.wanted = false;
              selected = record;
              record.wanted = true;
              record.lastState = state(control);
            }
            sync();
            if (selected === record && state(control) === "paused") clickPlay(record);
          });
          row.append(button);
          sync();
        }
        function scan() {
          if (!isAudioPage()) {
            cancel();
            selected = null;
            for (const record of records) {
              record.button.remove();
              if (record.changedPosition) record.row.style.position = record.originalPosition;
            }
            records.clear();
            sync();
            return;
          }
          for (const record of records) {
            if (!record.row.isConnected || !record.control.isConnected) {
              record.button.remove();
              if (record.changedPosition) record.row.style.position = record.originalPosition;
              if (selected === record) {
                selected = null;
                cancel();
                sync();
              }
              records.delete(record);
            }
          }
          const candidates = document.querySelectorAll(
            'svg[aria-label], svg title, button[aria-label], [role="button"][aria-label]'
          );
          for (const icon of candidates) {
            const label = icon.getAttribute("aria-label") || icon.textContent.trim();
            if (!PLAY.test(label) && !PAUSE.test(label)) continue;
            const control = icon.closest('button, [role="button"]') || icon.closest("svg")?.parentElement;
            if (!control || control.closest(".instaaudio-repeat") || !state(control)) continue;
            if ([...records].some((record) => record.control === control)) continue;
            const row = findRow(control);
            if (row) mount2(control, row);
          }
          for (const record of records) {
            const rowBox = record.row.getBoundingClientRect();
            const playBox = record.control.getBoundingClientRect();
            record.button.style.left = `${Math.max(0, playBox.left - rowBox.left - 42)}px`;
            record.button.style.top = `${playBox.top - rowBox.top + (playBox.height - 32) / 2}px`;
            const nextState = state(record.control);
            if (selected === record && record.wanted && record.lastState === "playing" && nextState === "paused")
              restart(record);
            record.lastState = nextState;
          }
        }
        document.addEventListener(
          "click",
          (event) => {
            if (internalClick) return;
            for (const record of records) {
              if (!record.control.contains(event.target)) continue;
              cancel();
              if (selected === record) {
                record.wanted = state(record.control) !== "playing";
              } else if (selected) {
                selected.wanted = false;
                selected = null;
                sync();
              }
              break;
            }
          },
          true
        );
        document.addEventListener("instaaudio:status:v1", (event) => {
          if (event.detail === "finished" && selected) restart(selected);
        });
        scan();
        setInterval(scan, 150);
      })();
      ;
      (() => {
        "use strict";
        const UI = globalThis.InstaAudioUI;
        const host = document.createElement("div");
        host.id = "instaaudio-tools";
        const root = host.attachShadow({ mode: "open" });
        const style = document.createElement("style");
        style.textContent = UI.styles;
        root.append(style);
        const dialog = document.createElement("dialog");
        dialog.setAttribute("aria-label", "Media download");
        dialog.lang = "en";
        host.lang = "en";
        host.dir = "ltr";
        root.append(dialog);
        document.documentElement.append(host);
        UI.theme(host);
        let catalog = [];
        let badges = [];
        let toastTimer;
        let lastURL = location.href;
        let closing = false;
        let lastFocus;
        let dialogRevision = 0;
        const inlineButtons = /* @__PURE__ */ new Map();
        function node(tag, text, className) {
          const item = document.createElement(tag);
          if (text) item.textContent = text;
          if (className) item.className = className;
          return item;
        }
        const allowed = globalThis.InstaAudioDownloadCore.allowed;
        function appendCredit() {
          if (dialog.querySelector(".extension-credit")) return;
          const credit = node("footer", null, "extension-credit");
          const author = node("a", "© 2026 oMoath");
          author.href = "https://github.com/oMoath";
          author.target = "_blank";
          author.rel = "noopener noreferrer";
          credit.append(author, node("span", `v${globalThis.InstaAudioRuntime.version}`));
          dialog.append(credit);
        }
        function normalizeVariant(item) {
          if (!item || !allowed(item.url) || !["image", "video"].includes(item.kind)) return null;
          if (item.mode === "dash" && item.audioUrl && !allowed(item.audioUrl)) return null;
          return {
            url: item.url,
            kind: item.kind,
            width: Math.max(0, Math.min(2e4, Number(item.width) || 0)),
            height: Math.max(0, Math.min(2e4, Number(item.height) || 0)),
            mode: item.mode === "dash" ? "dash" : "direct",
            audioUrl: item.mode === "dash" ? item.audioUrl || null : null,
            codec: String(item.codec || ""),
            bandwidth: Number(item.bandwidth) || 0
          };
        }
        function unique(items) {
          const byURL = /* @__PURE__ */ new Map();
          for (const item of items.map(normalizeVariant).filter(Boolean)) {
            const key = `${item.mode}:${item.url}:${item.audioUrl || ""}`;
            const previous = byURL.get(key);
            if (!previous || item.width * item.height > previous.width * previous.height)
              byURL.set(key, item);
          }
          return [...byURL.values()].sort((a, b) => b.width * b.height - a.width * a.height);
        }
        document.addEventListener("instaaudio:catalog:v1", (event) => {
          if (typeof event.detail !== "string" || event.detail.length > 4 * 1024 * 1024) return;
          try {
            const data = JSON.parse(event.detail);
            if (!Array.isArray(data)) return;
            catalog = data.slice(-200).filter((item) => item && Array.isArray(item.variants)).map((item) => ({
              type: item.type,
              id: String(item.id || ""),
              code: String(item.code || ""),
              username: String(item.username || ""),
              variants: unique(item.variants.slice(0, 40))
            }));
          } catch {
          }
        });
        function requestCatalog() {
          document.dispatchEvent(new CustomEvent("instaaudio:catalog-request:v1"));
        }
        function visible(item) {
          let box = item.getBoundingClientRect();
          if (box.width < 40 || box.height < 40) return false;
          let left = Math.max(0, box.left), top = Math.max(0, box.top);
          let right = Math.min(innerWidth, box.right), bottom = Math.min(innerHeight, box.bottom);
          if (right - left < 40 || bottom - top < 40) return false;
          for (let parent = item; parent && parent !== document.body; parent = parent.parentElement) {
            const css = getComputedStyle(parent);
            if (css.display === "none" || css.visibility === "hidden" || Number(css.opacity) === 0)
              return false;
            if (parent !== item && /(hidden|clip|auto|scroll)/.test(`${css.overflowX} ${css.overflowY}`)) {
              box = parent.getBoundingClientRect();
              left = Math.max(left, box.left);
              right = Math.min(right, box.right);
              top = Math.max(top, box.top);
              bottom = Math.min(bottom, box.bottom);
            }
          }
          return right - left >= 40 && bottom - top >= 40;
        }
        function avatar(item) {
          return /profile picture|صورة الملف الشخصي|صورة ملف|صورة شخصية/i.test(item.alt || "");
        }
        function mediaElements() {
          return [...document.querySelectorAll("video, img")].filter((item) => {
            if (item.tagName === "IMG" && avatar(item)) return false;
            const box = item.getBoundingClientRect();
            return box.width >= 180 && box.height >= 140 && visible(item);
          }).filter((item) => item.tagName !== "IMG" || !item.parentElement?.querySelector("video"));
        }
        function sourceKey(value) {
          try {
            const url = new URL(value);
            return `${url.hostname}${url.pathname}`;
          } catch {
            return value;
          }
        }
        function contextFor(item) {
          const container = item.closest('article, [role="dialog"]') || item.parentElement;
          const link = container?.querySelector('a[href*="/p/"],a[href*="/reel/"],a[href*="/reels/"]');
          const pathname = /^\/(?:p|tv|reel|reels)\/[^/]+/.test(location.pathname) ? location.pathname : link ? new URL(link.href).pathname : location.pathname;
          return {
            code: pathname.match(/\/(?:p|tv|reel|reels)\/([^/]+)/)?.[1] || "",
            id: /^\/stories\/highlights\//.test(location.pathname) ? "" : location.pathname.match(/^\/stories\/[^/]+\/([^/]+)/)?.[1] || ""
          };
        }
        function choices(item) {
          const kind = item.tagName === "VIDEO" ? "video" : "image";
          const result = [];
          const current = item.currentSrc || item.src;
          const width = item.videoWidth || item.naturalWidth || 0;
          const height = item.videoHeight || item.naturalHeight || 0;
          if (allowed(current)) result.push({ url: current, kind, width, height });
          if (kind === "image") {
            const sets = [
              item.srcset,
              ...[...item.parentElement?.querySelectorAll("source") || []].map(
                (source) => source.srcset
              )
            ];
            for (const set of sets)
              for (const entry of (set || "").split(/,\s*(?=https?:)/)) {
                const [url, descriptor] = entry.trim().split(/\s+/);
                const pixels = descriptor?.endsWith("w") ? parseFloat(descriptor) : 0;
                const density = descriptor?.endsWith("x") ? parseFloat(descriptor) : 0;
                const w = pixels || (density && item.clientWidth ? Math.round(density * item.clientWidth) : 0);
                result.push({
                  url,
                  kind,
                  width: w,
                  height: width && height && w ? Math.round(w * height / width) : 0
                });
              }
          } else {
            for (const source of item.querySelectorAll("source[src]"))
              result.push({
                url: source.src,
                kind,
                width: Number(source.dataset.width) || 0,
                height: Number(source.dataset.height) || 0
              });
          }
          if (kind === "image" && avatar(item)) return unique(result);
          const context = contextFor(item);
          const matching = catalog.filter(
            (record) => record.type === "media" && (context.code && record.code === context.code || context.id && record.id.split("_")[0] === context.id || record.variants.some((variant) => sourceKey(variant.url) === sourceKey(current)))
          );
          for (const record of matching)
            result.push(...record.variants.filter((variant) => variant.kind === kind));
          return unique(result);
        }
        function toast(text) {
          const previous = root.querySelector(".toast");
          if (previous) {
            gsap.killTweensOf(previous);
            previous.remove();
          }
          clearTimeout(toastTimer);
          const message = node("div", null, "toast");
          message.append(UI.icon("check", 18), node("span", text));
          message.setAttribute("role", "status");
          root.append(message);
          UI.enter(message);
          toastTimer = setTimeout(() => UI.exit(message, () => message.remove()), 3500);
        }
        function close(immediate = false) {
          if (!dialog.open || closing) return;
          dialogRevision++;
          closing = true;
          const finish = () => {
            dialog.close();
            gsap.set(dialog, { clearProps: "transform,opacity,visibility" });
            closing = false;
            if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
          };
          if (immediate) {
            gsap.killTweensOf(dialog);
            finish();
          } else UI.exit(dialog, finish);
        }
        dialog.addEventListener("cancel", (event) => {
          event.preventDefault();
          close();
        });
        dialog.addEventListener("click", (event) => {
          if (event.target !== dialog) return;
          const box = dialog.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)
            close();
        });
        function open(title, { profile = false, subtitle = "" } = {}) {
          dialogRevision++;
          const fresh = !dialog.open;
          if (fresh) lastFocus = root.activeElement || document.activeElement;
          gsap.killTweensOf(dialog);
          closing = false;
          dialog.replaceChildren();
          dialog.className = profile ? "profile-dialog" : "";
          const header = node("header", null, "dialog-header");
          const copy = node("div", null, "header-copy");
          const heading = node("h2", title);
          heading.id = "instaaudio-dialog-title";
          copy.append(heading);
          if (subtitle) copy.append(node("span", subtitle, "header-subtitle"));
          const dismiss = node("button", null, "icon-button close");
          dismiss.setAttribute("aria-label", "Close");
          dismiss.append(UI.icon("close", 20));
          dismiss.addEventListener("click", () => close());
          header.append(copy, dismiss);
          dialog.append(header);
          dialog.setAttribute("aria-labelledby", heading.id);
          if (fresh) {
            dialog.showModal();
            UI.enter(dialog);
          } else {
            gsap.set(dialog, { clearProps: "transform,opacity,visibility" });
          }
          dialog.scrollTop = 0;
        }
        function extensionFor(item) {
          if (item.kind === "video") return "mp4";
          const match = new URL(item.url).pathname.match(/\.(png|webp|jpe?g|avif)(?:$|\/)/i);
          return match ? match[1].toLowerCase() : "jpg";
        }
        async function saveVariant(item, label, progress, saveAs = true) {
          const filename = `${label}-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}.${extensionFor(item)}`;
          let url = item.url;
          if (item.mode === "dash") {
            const blob = await globalThis.InstaAudioAssembler.assemble(
              item,
              (stage, percent) => progress(`${stage}… ${percent}%`)
            );
            url = URL.createObjectURL(blob);
          }
          try {
            const result = await globalThis.InstaAudioRuntime.download({
              url,
              filename,
              saveAs,
              assembled: item.mode === "dash"
            });
            if (!result?.ok)
              throw new Error(
                result?.error || "Couldn’t start the download. Refresh the page and try again."
              );
            return result;
          } finally {
            if (url !== item.url) setTimeout(() => URL.revokeObjectURL(url), 12e4);
          }
        }
        async function download(item, label, status, button) {
          button.disabled = true;
          status.textContent = "Choose where to save your file…";
          try {
            await saveVariant(item, label, (text) => {
              status.textContent = text;
            });
            status.textContent = "Download started. Check your browser’s downloads for progress.";
          } catch (error) {
            status.textContent = /cancel/i.test(error.message) ? "Download canceled." : error.message;
          } finally {
            button.disabled = false;
          }
        }
        function showChoices(items, title, label, preview = false, subtitle = "") {
          open(title, { profile: preview, subtitle });
          if (!items.length) {
            const empty = node("div", null, "empty");
            const symbol = node("div", null, "empty-symbol");
            symbol.append(UI.icon("download"));
            empty.append(
              symbol,
              node("h3", "No download available yet"),
              node(
                "p",
                "Play this media, then try again. Some streaming formats don’t provide a downloadable file."
              )
            );
            const retry = node("button", "Close", "secondary");
            retry.addEventListener("click", () => close());
            empty.append(retry);
            dialog.append(empty);
            appendCredit();
            return;
          }
          let selectedIndex = 0;
          let image;
          if (preview) {
            image = node("img", null, "preview");
            image.alt = subtitle ? `${subtitle} profile photo` : "Profile photo preview";
            image.referrerPolicy = "no-referrer";
            image.src = items[0].url;
            image.addEventListener(
              "error",
              () => toast("Couldn’t load the photo. Refresh the page and try again.")
            );
            image.tabIndex = 0;
            image.setAttribute("role", "button");
            image.setAttribute("aria-label", "Zoom profile photo");
            image.setAttribute("aria-pressed", "false");
            const zoom = () => {
              const active = image.classList.toggle("zoomed");
              image.setAttribute("aria-pressed", String(active));
              image.setAttribute("aria-label", active ? "Zoom out" : "Zoom profile photo");
              if (active)
                requestAnimationFrame(() => {
                  const stage2 = image.parentElement;
                  stage2.scrollLeft = (stage2.scrollWidth - stage2.clientWidth) / 2;
                  stage2.scrollTop = (stage2.scrollHeight - stage2.clientHeight) / 2;
                });
            };
            image.addEventListener("click", zoom);
            image.addEventListener("keydown", (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                zoom();
              }
            });
            const stage = node("div", null, "preview-stage");
            stage.append(image);
            dialog.append(stage);
          }
          const section = node("div", null, preview ? "profile-controls" : "section");
          let picker;
          let pickerResolution;
          let optionsParent = section;
          if (preview) {
            picker = node("details", null, "quality-picker");
            const summary = node("summary");
            summary.append(UI.icon("photo", 18), node("span", "Photo quality", "picker-label"));
            pickerResolution = node("span", null, "picker-resolution");
            const chevron = UI.icon("down", 16);
            chevron.classList.add("picker-chevron");
            summary.append(pickerResolution, chevron);
            picker.append(summary);
            section.append(picker);
            optionsParent = picker;
          } else {
            const heading = node("div", null, "quality-heading");
            heading.id = "instaaudio-quality-label";
            heading.append(
              node("span", "Quality"),
              node(
                "span",
                `${items.length} ${items.length === 1 ? "version" : "versions"} available`,
                "quality-count"
              )
            );
            section.append(heading);
          }
          const options = node("div", null, "quality-options");
          options.id = "instaaudio-quality";
          options.setAttribute("role", "radiogroup");
          options.setAttribute("aria-label", preview ? "Photo quality" : "Download quality");
          const resolution = (item) => item.width && item.height ? `${item.width} × ${item.height}` : item.width ? `${item.width}px wide` : "Resolution not provided";
          if (pickerResolution) pickerResolution.textContent = resolution(items[0]);
          items.forEach((item, index) => {
            const label2 = node("label", null, "quality-option");
            const input = node("input", null, "sr-only");
            input.type = "radio";
            input.name = "instaaudio-quality";
            input.value = String(index);
            input.checked = index === 0;
            const copy = node("span", null, "row-copy");
            const quality = item.kind === "video" && item.width && item.height ? `${Math.min(item.width, item.height)}p` : item.width && item.height ? resolution(item) : `Available version ${index + 1}`;
            const name = node("span", quality, "quality-name");
            if (index === 0 && item.width && item.height && (!preview || item.measured)) {
              name.append(node("span", preview ? "Highest resolution" : "Best available", "quality-tag"));
            }
            copy.append(
              name,
              node(
                "span",
                `${resolution(item)} · ${extensionFor(item).toUpperCase()}${item.mode === "dash" ? item.audioUrl ? " · Video + audio" : " · Silent video" : ""}`,
                "quality-details"
              )
            );
            const check = node("span", null, "selection");
            check.append(UI.icon("check", 12));
            label2.append(input, copy, check);
            options.append(label2);
            input.addEventListener("change", () => {
              selectedIndex = index;
              if (image) {
                image.src = item.url;
                image.classList.remove("zoomed");
                image.setAttribute("aria-pressed", "false");
                image.setAttribute("aria-label", "Zoom profile photo");
                pickerResolution.textContent = resolution(item);
                picker.open = false;
              }
            });
          });
          optionsParent.append(options);
          dialog.append(section);
          const footer = preview ? section : node("div", null, "download-footer");
          const status = node("p", "", "status");
          status.setAttribute("role", "status");
          status.setAttribute("aria-live", "polite");
          const save = node("button", null, "primary");
          save.append(UI.icon("download", 18), node("span", preview ? "Download photo" : "Download"));
          save.addEventListener("click", () => download(items[selectedIndex], label, status, save));
          footer.append(save, status);
          if (!preview) dialog.append(footer);
          appendCredit();
        }
        function resolveMedia(item) {
          const requestId = crypto.randomUUID();
          const context = contextFor(item);
          item.setAttribute("data-instaaudio-resolve", requestId);
          return new Promise((resolve) => {
            const finish = (result) => {
              clearTimeout(timer);
              document.removeEventListener("instaaudio:resolved:v1", listener);
              if (item.getAttribute("data-instaaudio-resolve") === requestId)
                item.removeAttribute("data-instaaudio-resolve");
              resolve(result);
            };
            const listener = (event) => {
              try {
                const data = JSON.parse(event.detail);
                if (data.requestId === requestId) finish(data);
              } catch {
              }
            };
            const timer = setTimeout(
              () => finish({ ok: false, error: "Media lookup timed out. Try again." }),
              15e3
            );
            document.addEventListener("instaaudio:resolved:v1", listener);
            document.dispatchEvent(
              new CustomEvent("instaaudio:resolve:v1", {
                detail: JSON.stringify({ requestId, ...context })
              })
            );
          });
        }
        function showPost(result, source) {
          const items = result.post.items.slice(0, 40).map((item) => ({
            id: String(item.id || ""),
            kind: item.kind === "video" ? "video" : "image",
            variants: unique(item.variants || []).filter((variant) => variant.kind === item.kind)
          })).filter((item) => item.variants.length);
          if (!items.length) return false;
          const byID = result.activeId ? items.findIndex((item) => item.id.split("_")[0] === String(result.activeId).split("_")[0]) : -1;
          const byURL = items.findIndex(
            (item) => item.variants.some(
              (variant) => globalThis.InstaAudioDownloadCore.sameURL(variant.url, source.currentSrc || source.src)
            )
          );
          const byKind = source.tagName === "VIDEO" ? items.findIndex((item) => item.kind === "video") : -1;
          if (source.tagName === "VIDEO" && byKind < 0) return false;
          const story = /^\/stories\//.test(location.pathname);
          const render = (index) => {
            const item = items[index];
            const label = `instagram-${story ? "story" : "post"}-${result.post.code || result.post.id || "media"}-${index + 1}`;
            showChoices(
              item.variants,
              story ? "Download story" : item.kind === "video" ? "Download video" : "Download photo",
              label
            );
            if (result.post.incomplete) {
              const note = node(
                "p",
                `${items.length} of ${result.post.expectedCount} items are available to download.`,
                "availability-note"
              );
              dialog.insertBefore(note, dialog.children[1]);
            }
            if (items.length > 1) {
              const tabs = node("div", null, "album-switcher");
              tabs.setAttribute("role", "tablist");
              tabs.setAttribute("aria-label", "Post items");
              items.forEach((child, position) => {
                const button = node(
                  "button",
                  `${child.kind === "video" ? "Video" : "Photo"} ${position + 1}`,
                  "album-tab"
                );
                button.setAttribute("role", "tab");
                button.setAttribute("aria-selected", String(index === position));
                button.addEventListener("click", () => render(position));
                tabs.append(button);
              });
              dialog.insertBefore(tabs, dialog.children[1]);
              const all = node("button", `Download all (${items.length})`, "secondary-download");
              all.addEventListener("click", async () => {
                const status = dialog.querySelector(".status");
                const single = dialog.querySelector(".primary");
                const tabs2 = [...dialog.querySelectorAll(".album-tab")];
                all.disabled = single.disabled = true;
                tabs2.forEach((tab) => {
                  tab.disabled = true;
                });
                let completed = 0;
                try {
                  for (let position = 0; position < items.length; position++) {
                    status.textContent = `Saving ${position + 1} of ${items.length}…`;
                    await saveVariant(
                      items[position].variants[0],
                      `instagram-post-${result.post.code || result.post.id || "album"}-${position + 1}`,
                      (text) => {
                        status.textContent = `${position + 1}/${items.length} · ${text}`;
                      },
                      false
                    );
                    completed++;
                  }
                  status.textContent = `${completed} downloads started. Check your browser’s downloads for progress.`;
                } catch (error) {
                  status.textContent = `${completed}/${items.length} started. ${error.message}`;
                } finally {
                  all.disabled = single.disabled = false;
                  tabs2.forEach((tab) => {
                    tab.disabled = false;
                  });
                }
              });
              dialog.querySelector(".download-footer").append(all);
            }
            appendMediaActions(source);
          };
          render(byID >= 0 ? byID : byURL >= 0 ? byURL : byKind >= 0 ? byKind : 0);
          return true;
        }
        async function downloadMedia(item) {
          requestCatalog();
          const story = /^\/stories\//.test(location.pathname);
          const title = story ? "Download story" : item.tagName === "VIDEO" ? "Download video" : "Download photo";
          open(title);
          const revision = dialogRevision, pageURL = location.href;
          const loading = node("div", null, "empty");
          const status = node("p", "Finding downloadable media…");
          status.setAttribute("role", "status");
          loading.append(status);
          dialog.append(loading);
          const result = await resolveMedia(item);
          if (!dialog.open || closing || dialogRevision !== revision || pageURL !== location.href) return;
          if (result.ok && result.post && Array.isArray(result.post.items) && showPost(result, item))
            return;
          const kind = result.kind || (item.tagName === "VIDEO" ? "video" : "image");
          const fallback = choices(item).filter((variant) => variant.kind === kind);
          showChoices(
            fallback,
            !story && kind === "video" ? "Download video" : title,
            story ? "instagram-story" : "instagram-media"
          );
          if (!fallback.length && result.error)
            dialog.querySelector(".empty p").textContent = result.error;
          appendMediaActions(item);
        }
        function profileName(image) {
          const fromAlt = image.alt?.match(/^(.+?)['’]s profile picture$/i)?.[1];
          const link = image.closest("a[href]");
          const fromLink = link?.pathname.match(/^\/([\w.]+)\/$/)?.[1];
          const fromPage = location.pathname.match(/^\/([\w.]+)\/?$/)?.[1];
          return fromAlt || fromLink || fromPage || "";
        }
        async function previewProfile(image) {
          requestCatalog();
          const username = profileName(image);
          const extra = catalog.filter(
            (item) => item.type === "profile" && item.username.toLowerCase() === username.toLowerCase()
          );
          const items = unique([...extra.flatMap((record) => record.variants), ...choices(image)]);
          const subtitle = username ? `@${username}` : "";
          open("Profile photo", { profile: true, subtitle });
          const revision = dialogRevision;
          const pageURL = location.href;
          const loading = node("div", null, "empty");
          const status = node("p", "Checking photo quality…");
          status.setAttribute("role", "status");
          loading.append(status);
          dialog.append(loading);
          const ranked = await globalThis.InstaAudioImageQuality.rank(items);
          if (!dialog.open || closing || revision !== dialogRevision || pageURL !== location.href) return;
          showChoices(
            ranked,
            "Profile photo",
            `instagram-profile-${username || "picture"}`,
            true,
            subtitle
          );
        }
        function currentMedia() {
          const elements = mediaElements();
          return elements.sort((a, b) => {
            const score = (item) => {
              const box = item.getBoundingClientRect();
              return (item.tagName === "VIDEO" ? 1e9 + (!item.paused ? 1e8 : 0) : 0) + Math.min(box.width, innerWidth) * Math.min(box.height, innerHeight) - Math.abs(box.top + box.height / 2 - innerHeight / 2);
            };
            return score(b) - score(a);
          })[0];
        }
        async function copyLink(current) {
          const article = current?.closest("article");
          const link = article?.querySelector('a[href*="/p/"],a[href*="/reel/"]');
          const url = new URL(link?.href || location.href);
          url.search = "";
          url.hash = "";
          try {
            await navigator.clipboard.writeText(url.href);
            toast("Link copied");
          } catch {
            toast("Couldn’t copy the link. Allow clipboard access and try again.");
          }
        }
        function appendMediaActions(item) {
          const section = node("section", null, "context-actions");
          const copy = node("button", null, "text-action");
          copy.append(UI.icon("link", 16), node("span", "Copy link"));
          copy.addEventListener("click", () => copyLink(item));
          section.append(copy);
          if (item.tagName === "VIDEO") {
            const details = node("details", null, "context-speed");
            const summary = node("summary");
            summary.append(UI.icon("speed", 16), node("span", "Playback speed"));
            details.append(summary);
            const options = node("div", null, "speed-options");
            options.id = "instaaudio-speed";
            options.setAttribute("role", "radiogroup");
            options.setAttribute("aria-label", "Playback speed");
            for (const rate of [0.5, 0.75, 1, 1.25, 1.5, 2]) {
              const label = node("label", null, "speed-option");
              const input = node("input", null, "sr-only");
              input.type = "radio";
              input.name = "instaaudio-speed";
              input.value = String(rate);
              input.checked = item.playbackRate === rate;
              input.addEventListener("change", () => {
                item.playbackRate = rate;
              });
              label.append(input, node("span", `${rate}×`));
              options.append(label);
            }
            details.append(options);
            section.append(details);
          }
          dialog.insertBefore(section, dialog.querySelector(".extension-credit"));
        }
        document.addEventListener(
          "click",
          (event) => {
            if (!event.altKey || !(event.target instanceof HTMLImageElement) || !avatar(event.target))
              return;
            event.preventDefault();
            event.stopImmediatePropagation();
            requestCatalog();
            previewProfile(event.target);
          },
          true
        );
        const MORE = /^(more|more options|options|المزيد|المزيد من الخيارات)$/i;
        const STORY_CONTROL = /^(audio is playing|audio is muted|mute|unmute|turn sound (?:on|off)|sound (?:on|off)|pause|play|إيقاف مؤقت|كتم الصوت|إلغاء كتم الصوت)$/i;
        const FOLLOW = /^(follow|following|requested|متابعة|تتابعه|تم الطلب)$/i;
        function controlVisible(element) {
          const box = element.getBoundingClientRect();
          return box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth && getComputedStyle(element).visibility !== "hidden";
        }
        function controls(scope, pattern) {
          const found = /* @__PURE__ */ new Set();
          for (const icon of scope.querySelectorAll("[aria-label],svg title")) {
            const label = icon.getAttribute("aria-label") || icon.textContent.trim();
            if (!pattern.test(label)) continue;
            const control = icon.closest('button,[role="button"]') || icon.closest("svg")?.parentElement;
            if (control && controlVisible(control)) found.add(control);
          }
          return [...found];
        }
        function hasAuthor(row) {
          if ([...row.querySelectorAll("img")].some(avatar)) return true;
          const author = [...row.querySelectorAll("a[href]")].some((link) => {
            try {
              const url = new URL(link.href);
              return url.origin === location.origin && /^\/[\w.]+\/?$/.test(url.pathname) && !/^\/(?:accounts|explore|direct|reels|stories)\/?$/.test(url.pathname);
            } catch {
              return false;
            }
          });
          return author && [...row.querySelectorAll("img")].some((image) => {
            const box = image.getBoundingClientRect();
            return box.width > 0 && box.width <= 96 && box.height > 0 && box.height <= 96;
          });
        }
        function compactHeader(control, scope) {
          const semantic = control.closest("header");
          if (semantic && scope.contains(semantic) && semantic.getBoundingClientRect().height <= 130)
            return semantic;
          for (let row = control.parentElement, depth = 0; row && scope.contains(row) && depth < 16; row = row.parentElement, depth++) {
            const box = row.getBoundingClientRect();
            if (box.height > 130) break;
            if (hasAuthor(row)) return row;
          }
          return null;
        }
        function findHeader(media, story) {
          const mediaBox = media.getBoundingClientRect();
          for (let scope = media.parentElement, depth = 0; scope && scope !== document.body && depth < 32; scope = scope.parentElement, depth++) {
            if (!story && scope.matches('a[href*="/p/"],a[href*="/reel/"]')) return null;
            const storyControls = story ? controls(scope, STORY_CONTROL) : [];
            const candidates = (story && storyControls.length ? storyControls : controls(scope, MORE)).filter((control) => {
              const box = control.getBoundingClientRect();
              return box.top <= mediaBox.top + 120 && box.bottom >= mediaBox.top - 160;
            });
            for (const control of candidates) {
              const header = compactHeader(control, scope);
              if (header) return { scope, header, control };
            }
            if (!story) {
              const header = [...scope.querySelectorAll("header")].find((item) => {
                const box = item.getBoundingClientRect();
                return box.height <= 110 && box.width >= 150 && controlVisible(item) && box.top <= mediaBox.top + 120 && box.bottom >= mediaBox.top - 160 && hasAuthor(item);
              });
              if (header) return { scope, header, control: controls(header, MORE)[0] || null };
              if (/^\/reels?(?:\/|$)/.test(location.pathname)) {
                const more = controls(scope, MORE).filter((control) => {
                  const box = control.getBoundingClientRect();
                  return box.top >= mediaBox.top - 30 && box.bottom <= mediaBox.bottom + 60 && box.left >= mediaBox.right - 100 && box.right <= mediaBox.right + 160;
                });
                for (const control of more) {
                  for (let rail = control.parentElement, step = 0; rail && scope.contains(rail) && step < 6; rail = rail.parentElement, step++) {
                    const box = rail.getBoundingClientRect(), css = getComputedStyle(rail);
                    if (box.width <= 120 && box.height >= 80 && css.display === "flex" && css.flexDirection === "column" && rail.querySelectorAll('button,[role="button"]').length >= 3)
                      return { scope, header: rail, control };
                  }
                }
              }
            }
            if (scope.matches('[role="dialog"]') || scope.matches("article") && hasAuthor(scope)) break;
          }
          return null;
        }
        function placement(context, story) {
          const { header } = context;
          const follow = story ? null : [...header.querySelectorAll('button,[role="button"],a,span')].find(
            (item) => FOLLOW.test(item.textContent.trim())
          );
          const followControl = follow?.closest('button,[role="button"],a') || follow;
          const nativeControl = context.control?.isConnected && header.contains(context.control) ? context.control : controls(header, story ? STORY_CONTROL : MORE)[0] || controls(header, MORE)[0];
          let anchor = nativeControl || followControl;
          if (followControl && nativeControl) {
            for (let group = followControl.parentElement; group && group !== header; group = group.parentElement) {
              if (group.contains(nativeControl)) {
                if (!hasAuthor(group)) anchor = followControl;
                break;
              }
            }
          }
          if (!anchor) return { parent: header, before: null };
          for (let parent = anchor.parentElement; parent && header.contains(parent); parent = parent.parentElement) {
            const css = getComputedStyle(parent);
            if (!parent.matches('button,[role="button"],a') && (parent === header || (css.display === "flex" || css.display === "inline-flex") && css.flexDirection === "row" && !hasAuthor(parent))) {
              let before = anchor;
              while (before.parentElement !== parent) before = before.parentElement;
              return { parent, before };
            }
            if (parent === header) break;
          }
          return { parent: header, before: null };
        }
        function activeIn(scope) {
          return mediaElements().filter((item) => scope.contains(item)).sort((a, b) => {
            const score = (item) => {
              const box = item.getBoundingClientRect();
              const width = Math.min(box.right, innerWidth) - Math.max(box.left, 0);
              const height = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
              return width * height + (item.tagName === "VIDEO" ? 1e9 + (!item.paused ? 1e7 : 0) : 0);
            };
            return score(b) - score(a);
          })[0];
        }
        function mountDownload(context, story) {
          const { header } = context;
          let record = inlineButtons.get(header);
          const { parent, before } = placement(context, story);
          if (!record) {
            for (const stale of header.querySelectorAll("[data-instaaudio-download]")) stale.remove();
            const container = node("span");
            container.dataset.instaaudioDownload = story ? "story" : "post";
            container.lang = "en";
            const shadow = container.attachShadow({ mode: "open" });
            const css = node("style");
            css.textContent = UI.inlineStyles;
            const button = node("button", null, "native-download");
            button.type = "button";
            button.setAttribute("aria-label", story ? "Download story" : "Download media");
            button.title = story ? "Download story" : "Download";
            button.setAttribute("aria-haspopup", "dialog");
            button.append(UI.icon("download", 20));
            shadow.append(css, button);
            record = { host: container, button, scope: context.scope, context, page: location.pathname };
            button.addEventListener("click", (event) => {
              event.preventDefault();
              event.stopPropagation();
              const media = activeIn(record.scope);
              if (media) downloadMedia(media);
              else toast("This media is no longer visible. Open it again to download.");
            });
            for (const type of ["pointerdown", "mousedown"])
              container.addEventListener(type, (event) => event.stopPropagation());
            inlineButtons.set(header, record);
          }
          if (record.host.parentElement !== parent || record.host.nextSibling !== before)
            parent.insertBefore(record.host, before);
          record.scope = context.scope;
          record.context = context;
          UI.theme(record.host);
          return record;
        }
        function scan() {
          UI.theme(host);
          if (lastURL !== location.href) {
            lastURL = location.href;
            close(true);
            requestCatalog();
          }
          const story = /^\/stories\//.test(location.pathname);
          for (const [header, record] of inlineButtons) {
            if (!header.isConnected || !record.scope.isConnected || record.page !== location.pathname) {
              record.host.remove();
              inlineButtons.delete(header);
            } else if (!record.host.isConnected) {
              mountDownload(record.context, story);
            }
          }
          const media = story ? [currentMedia()].filter(Boolean) : mediaElements();
          const seen = /* @__PURE__ */ new Set();
          for (const item of media) {
            const context = findHeader(item, story);
            if (!context || seen.has(context.header)) continue;
            seen.add(context.header);
            mountDownload(context, story);
          }
          const profile = [...document.querySelectorAll("header img")].find(
            (item) => avatar(item) && visible(item) && item.getBoundingClientRect().width >= 70
          );
          for (const badge of badges) if (badge.target !== profile) badge.button.remove();
          badges = badges.filter((badge) => badge.target === profile);
          if (profile && !badges.length) {
            const button = node("button", null, "badge profile");
            button.append(UI.icon("expand", 15));
            button.setAttribute("aria-label", "Preview profile photo");
            button.title = "Preview profile photo";
            button.addEventListener("click", () => previewProfile(profile));
            root.append(button);
            badges.push({ target: profile, button });
          }
          const positions = badges.map((badge) => {
            const box = badge.target.getBoundingClientRect();
            return {
              badge,
              left: `${Math.max(6, Math.min(innerWidth - 40, box.right - 30))}px`,
              top: `${Math.max(6, box.bottom - 30)}px`
            };
          });
          for (const { badge, left, top } of positions) {
            badge.button.style.left = left;
            badge.button.style.top = top;
          }
        }
        let frame;
        const reposition = () => {
          if (frame) return;
          frame = requestAnimationFrame(() => {
            frame = null;
            scan();
          });
        };
        document.addEventListener("scroll", reposition, { capture: true, passive: true });
        window.addEventListener("resize", reposition);
        const observer = new MutationObserver((mutations) => {
          const removedButton = [...inlineButtons].some(
            ([header, record]) => header.isConnected && !record.host.isConnected
          );
          const nativeChange = mutations.some(
            (mutation) => [...mutation.addedNodes].some(
              (item) => item.nodeType === Node.ELEMENT_NODE && !item.matches("[data-instaaudio-download],#instaaudio-tools,.instaaudio-repeat")
            )
          );
          if (removedButton || nativeChange) reposition();
        });
        observer.observe(document.body, { childList: true, subtree: true });
        requestCatalog();
        scan();
        setInterval(scan, 500);
      })();
    };
    const pageSource = "// SPDX-License-Identifier: MIT\n// Copyright (c) 2026 oMoath\n/* Media parsing shared by the page resolver and isolated downloader UI. */\nglobalThis.InstaAudioDownloadCore = (() => {\n  'use strict';\n  function allowed(url) {\n    try {\n      const value = new URL(url);\n      return (\n        value.protocol === 'https:' &&\n        !value.username &&\n        !value.password &&\n        ['instagram.com', 'cdninstagram.com', 'fbcdn.net'].some(\n          (domain) => value.hostname === domain || value.hostname.endsWith(`.${domain}`),\n        )\n      );\n    } catch {\n      return false;\n    }\n  }\n  function shortcodeID(code) {\n    if (!/^[A-Za-z0-9_-]{1,16}$/.test(code)) return '';\n    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';\n    let value = 0n;\n    for (const letter of code) value = value * 64n + BigInt(alphabet.indexOf(letter));\n    return value.toString();\n  }\n  function baseID(value) {\n    return String(value || '').split('_')[0];\n  }\n  function sameURL(a, b) {\n    try {\n      const first = new URL(a),\n        second = new URL(b);\n      return first.hostname === second.hostname && first.pathname === second.pathname;\n    } catch {\n      return false;\n    }\n  }\n  function dedupe(items) {\n    const result = new Map();\n    for (const item of items) {\n      if (!allowed(item.url) || (item.audioUrl && !allowed(item.audioUrl))) continue;\n      const key = `${item.mode || 'direct'}:${item.url}:${item.audioUrl || ''}`;\n      const previous = result.get(key);\n      if (!previous || item.width * item.height > previous.width * previous.height)\n        result.set(key, item);\n    }\n    return [...result.values()].sort(\n      (a, b) =>\n        b.width * b.height - a.width * a.height ||\n        (a.mode === 'direct' ? 0 : 1) - (b.mode === 'direct' ? 0 : 1) ||\n        (b.bandwidth || 0) - (a.bandwidth || 0),\n    );\n  }\n  function dimension(value) {\n    return Math.min(20000, Math.max(0, Number(value) || 0));\n  }\n  function direct(items, kind) {\n    return (Array.isArray(items) ? items : [])\n      .slice(0, 40)\n      .map((item) => ({\n        kind,\n        mode: 'direct',\n        url: item.url || item.src || item.progressive_url,\n        width: dimension(item.width || item.config_width || item.metadata?.width),\n        height: dimension(item.height || item.config_height || item.metadata?.height),\n      }))\n      .filter((item) => allowed(item.url));\n  }\n  function dashVersions(manifest, hasAudio) {\n    if (typeof manifest !== 'string' || manifest.length > 2 * 1024 * 1024) return [];\n    const xml = new DOMParser().parseFromString(manifest, 'application/xml');\n    if (\n      xml.querySelector('parsererror') ||\n      xml.getElementsByTagNameNS('*', 'ContentProtection').length\n    )\n      return [];\n    const representations = [...xml.getElementsByTagNameNS('*', 'Representation')]\n      .map((item) => {\n        const parent = item.parentElement;\n        const get = (key) => item.getAttribute(key) || parent?.getAttribute(key) || '';\n        const base = item.getElementsByTagNameNS('*', 'BaseURL')[0];\n        return {\n          url: base?.textContent.trim(),\n          mime: get('mimeType'),\n          codec: get('codecs'),\n          width: dimension(get('width')),\n          height: dimension(get('height')),\n          bandwidth: Number(get('bandwidth') || get('FBAvgBitrate')) || 0,\n        };\n      })\n      .filter((item) => allowed(item.url));\n    const audio = representations\n      .filter((item) => item.mime === 'audio/mp4')\n      .sort((a, b) => b.bandwidth - a.bandwidth)[0];\n    if (!audio && hasAudio !== false) return [];\n    return representations\n      .filter((item) => item.mime === 'video/mp4')\n      .map((item) => ({\n        ...item,\n        mode: 'dash',\n        kind: 'video',\n        audioUrl: audio?.url || null,\n        audioCodec: audio?.codec || '',\n      }));\n  }\n  function media(node, inherited = {}) {\n    if (!node || typeof node !== 'object') return null;\n    const images = direct(node.image_versions2?.candidates || node.display_resources, 'image');\n    if (allowed(node.display_url))\n      images.push({\n        kind: 'image',\n        mode: 'direct',\n        url: node.display_url,\n        width: dimension(node.dimensions?.width),\n        height: dimension(node.dimensions?.height),\n      });\n    const videos = direct(node.video_versions, 'video');\n    if (allowed(node.video_url))\n      videos.push({\n        kind: 'video',\n        mode: 'direct',\n        url: node.video_url,\n        width: dimension(node.dimensions?.width || node.original_width),\n        height: dimension(node.dimensions?.height || node.original_height),\n      });\n    const delivery =\n      node.videoDeliveryResponseFragment?.videoDeliveryResponseResult ||\n      node.video_delivery_response ||\n      node.videoDeliveryResponseResult;\n    videos.push(...direct(delivery?.progressive_urls || node.progressive_urls, 'video'));\n    const manifest =\n      node.video_dash_manifest ||\n      node.dash_manifest ||\n      delivery?.dash_manifest ||\n      delivery?.dash_manifest_xml_string;\n    const dash = dashVersions(manifest, node.has_audio);\n    const kind =\n      Number(node.media_type) === 2 ||\n      node.is_video === true ||\n      /GraphVideo$/i.test(node.__typename || '') ||\n      Number(node.video_duration) > 0 ||\n      node.product_type === 'clips' ||\n      videos.length ||\n      dash.length ||\n      delivery ||\n      manifest\n        ? 'video'\n        : 'image';\n    const variants = dedupe(kind === 'video' ? [...videos, ...dash] : images);\n    // Keep identifiable video records even before Instagram supplies the\n    // playable URLs. Their images are covers, not downloadable photo posts.\n    if (\n      !variants.length &&\n      !(kind === 'video' && (node.pk || node.id || node.code || node.shortcode))\n    )\n      return null;\n    return {\n      id: String(node.pk || node.id || ''),\n      code: String(node.code || node.shortcode || inherited.code || ''),\n      kind,\n      poster: dedupe(images)[0]?.url || '',\n      variants,\n    };\n  }\n  function post(node) {\n    if (!node || typeof node !== 'object') return null;\n    const code = String(node.code || node.shortcode || '');\n    const children =\n      node.carousel_media || node.edge_sidecar_to_children?.edges?.map((edge) => edge.node);\n    const items = Array.isArray(children)\n      ? children\n          .slice(0, 40)\n          .map((child) => media(child, { code }))\n          .filter(Boolean)\n      : [media(node)].filter(Boolean);\n    if (!items.length) return null;\n    const expectedCount = Array.isArray(children) ? children.length : 1;\n    return {\n      id: String(node.pk || node.id || ''),\n      code,\n      username: String(node.user?.username || node.owner?.username || ''),\n      expectedCount,\n      incomplete: items.length !== expectedCount || items.some((item) => !item.variants.length),\n      items,\n    };\n  }\n  function walk(root, visit, { limit = 12000, depth = 15 } = {}) {\n    const stack = [{ value: root, depth: 0 }],\n      seen = new Set();\n    while (stack.length && seen.size < limit) {\n      const current = stack.pop(),\n        value = current.value;\n      if (\n        !value ||\n        typeof value !== 'object' ||\n        seen.has(value) ||\n        current.depth > depth ||\n        value.nodeType ||\n        value === globalThis\n      )\n        continue;\n      seen.add(value);\n      if (visit(value) === false) continue;\n      let entries;\n      try {\n        entries = Object.entries(value);\n      } catch {\n        continue;\n      }\n      for (const [key, child] of entries.slice(0, 1000)) {\n        if (['return', 'sibling', 'alternate', 'stateNode', '_owner', 'ref'].includes(key))\n          continue;\n        if (child && typeof child === 'object')\n          stack.push({ value: child, depth: current.depth + 1 });\n      }\n    }\n  }\n  function collect(root) {\n    const results = [];\n    walk(root, (node) => {\n      const result = post(node);\n      // A recognized media object owns its nested delivery metadata. Walking\n      // those wrappers again would create duplicate, anonymous copies.\n      if (result) {\n        results.push(result);\n        return false;\n      }\n    });\n    return results;\n  }\n  function matches(post, context) {\n    return Boolean(\n      (context.code && post.code === context.code) ||\n      (context.id && baseID(post.id) === baseID(context.id)) ||\n      post.items.some(\n        (item) =>\n          (context.id && baseID(item.id) === baseID(context.id)) ||\n          (context.poster && sameURL(item.poster, context.poster)) ||\n          item.variants.some((variant) => sameURL(variant.url, context.src)),\n      ),\n    );\n  }\n  return {\n    allowed,\n    shortcodeID,\n    baseID,\n    sameURL,\n    direct,\n    dedupe,\n    dashVersions,\n    media,\n    post,\n    walk,\n    collect,\n    matches,\n  };\n})();\n\n;\n// SPDX-License-Identifier: MIT\n// Copyright (c) 2026 oMoath\n(() => {\n  'use strict';\n\n  const CONFIG = 'instaaudio:config:v1';\n  const STATUS = 'instaaudio:status:v1';\n  const nativePlay = HTMLMediaElement.prototype.play;\n  const isAudioPage = () => /\\/saved\\/audio(?:\\/|$)/i.test(location.pathname);\n  let enabled = false;\n  let current = null;\n  let lastPlayed = null;\n  let originalLoop = false;\n  let lastStatus = '';\n\n  function status(value) {\n    lastStatus = value;\n    document.dispatchEvent(new CustomEvent(STATUS, { detail: value }));\n  }\n\n  function release() {\n    if (current) {\n      current.loop = originalLoop;\n      current.removeEventListener('ended', onEnded);\n    }\n    current = null;\n  }\n\n  function select(media) {\n    if (media === current) return;\n    release();\n    current = media;\n    originalLoop = media.loop;\n    media.loop = true;\n    // Listen directly as Audio() instances need not be attached to the DOM.\n    media.addEventListener('ended', onEnded);\n    status('ready');\n  }\n\n  function onEnded(event) {\n    const media = event.target;\n    // The site may reset ended or replace the source in its own handler.\n    status('finished');\n    // Defer to let the site's own ended handlers finish first.\n    queueMicrotask(() => {\n      if (!enabled || !isAudioPage() || current !== media || !media.ended) return;\n      try {\n        media.currentTime = 0;\n        const result = nativePlay.call(media);\n        result?.catch(() => status('blocked'));\n      } catch {\n        status('blocked');\n      }\n    });\n  }\n\n  function onPlay(media) {\n    lastPlayed = media;\n    if (enabled && isAudioPage()) select(media);\n  }\n\n  // Instagram can create detached players; DOM observation alone misses them.\n  HTMLMediaElement.prototype.play = function (...args) {\n    const result = Reflect.apply(nativePlay, this, args);\n    onPlay(this);\n    return result;\n  };\n\n  // Covers autoplay and playback started through native browser controls too.\n  document.addEventListener(\n    'play',\n    (event) => {\n      if (event.target instanceof HTMLMediaElement) onPlay(event.target);\n    },\n    true,\n  );\n\n  function reconcile() {\n    if (!enabled || !isAudioPage()) {\n      release();\n      return;\n    }\n    if (current) {\n      current.loop = true;\n      return;\n    }\n    const playing =\n      lastPlayed && !lastPlayed.paused && !lastPlayed.ended\n        ? lastPlayed\n        : [...document.querySelectorAll('audio, video')].find(\n            (media) => !media.paused && !media.ended,\n          );\n    if (playing) select(playing);\n  }\n\n  document.addEventListener(CONFIG, (event) => {\n    if (event.detail !== 'on' && event.detail !== 'off') return;\n    const next = event.detail === 'on';\n    if (enabled !== next) {\n      enabled = next;\n      lastStatus = '';\n    }\n    reconcile();\n    status(enabled ? (current ? lastStatus || 'ready' : 'waiting') : 'off');\n  });\n\n  // Instagram navigates between pages without reloading the document.\n  setInterval(reconcile, 500);\n})();\n\n;\n// SPDX-License-Identifier: MIT\n// Copyright (c) 2026 oMoath\n(() => {\n  'use strict';\n  // Observe media metadata already delivered to this page. No extra requests,\n  // private API calls, credentials, or persistent account data are involved.\n  const cache = new Map();\n  const posts = new Map();\n  globalThis.InstaAudioGetLoadedPosts = () => [...posts.values()];\n  const MAX_TEXT = 8 * 1024 * 1024;\n  let timer;\n  const allowed = (value) => {\n    try {\n      const url = new URL(value);\n      return (\n        url.protocol === 'https:' &&\n        ['cdninstagram.com', 'fbcdn.net', 'instagram.com'].some(\n          (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`),\n        )\n      );\n    } catch {\n      return false;\n    }\n  };\n\n  function variants(items, kind) {\n    return (Array.isArray(items) ? items : [])\n      .slice(0, 30)\n      .filter((item) => item && allowed(item.url || item.src))\n      .map((item) => ({\n        url: item.url || item.src,\n        kind,\n        width: Number(item.width || item.config_width) || 0,\n        height: Number(item.height || item.config_height) || 0,\n      }));\n  }\n\n  function publish() {\n    clearTimeout(timer);\n    timer = setTimeout(\n      () =>\n        document.dispatchEvent(\n          new CustomEvent('instaaudio:catalog:v1', {\n            detail: JSON.stringify([...cache.values()]),\n          }),\n        ),\n      100,\n    );\n  }\n\n  function remember(record) {\n    const key = `${record.type}:${record.id || record.code || record.username || record.variants[0]?.url}`;\n    if (!record.variants.length) return;\n    const previous = cache.get(key);\n    if (previous)\n      record.variants = [\n        ...new Map(\n          [...previous.variants, ...record.variants].map((item) => [item.url, item]),\n        ).values(),\n      ].slice(0, 40);\n    cache.delete(key);\n    cache.set(key, record);\n    while (cache.size > 200) cache.delete(cache.keys().next().value);\n  }\n\n  function inspect(root) {\n    for (const post of globalThis.InstaAudioDownloadCore.collect(root)) {\n      const key = post.id || post.code || post.items[0]?.variants[0]?.url;\n      const previous = posts.get(key);\n      // Repeated thumbnail-only responses must not downgrade a resolved video.\n      if (\n        previous &&\n        previous.items.some((item) => item.kind === 'video') &&\n        !post.items.some((item) => item.kind === 'video') &&\n        previous.expectedCount === post.expectedCount\n      )\n        continue;\n      if (\n        previous &&\n        !previous.incomplete &&\n        post.incomplete &&\n        previous.items.length === post.items.length &&\n        previous.items.every(\n          (item, index) => item.id === post.items[index].id && item.kind === post.items[index].kind,\n        )\n      )\n        continue;\n      posts.delete(key);\n      posts.set(key, post);\n      while (posts.size > 200) posts.delete(posts.keys().next().value);\n    }\n    const stack = [root];\n    let visited = 0;\n    while (stack.length && visited++ < 60000) {\n      const node = stack.pop();\n      if (!node || typeof node !== 'object') continue;\n      if (Array.isArray(node)) {\n        stack.push(...node.slice(0, 1000));\n        continue;\n      }\n      const video = variants(node.video_versions, 'video');\n      if (allowed(node.video_url))\n        video.push({\n          url: node.video_url,\n          kind: 'video',\n          width: Number(node.dimensions?.width) || 0,\n          height: Number(node.dimensions?.height) || 0,\n        });\n      const images = variants(node.image_versions2?.candidates || node.display_resources, 'image');\n      if (allowed(node.display_url))\n        images.push({\n          url: node.display_url,\n          kind: 'image',\n          width: Number(node.dimensions?.width) || 0,\n          height: Number(node.dimensions?.height) || 0,\n        });\n      const id = String(node.pk || node.id || '').slice(0, 100);\n      const code = String(node.code || node.shortcode || '').slice(0, 80);\n      // Keep video posters separate from video download choices.\n      if (video.length || images.length)\n        remember({ type: 'media', id, code, variants: [...video, ...images] });\n      const avatar = variants(node.hd_profile_pic_versions, 'image');\n      for (const item of [node.hd_profile_pic_url_info]) {\n        if (item && allowed(item.url))\n          avatar.push({\n            url: item.url,\n            kind: 'image',\n            width: Number(item.width) || 0,\n            height: Number(item.height) || 0,\n          });\n      }\n      for (const url of [node.profile_pic_url_hd, node.profile_pic_url]) {\n        if (allowed(url)) avatar.push({ url, kind: 'image', width: 0, height: 0 });\n      }\n      if (node.username && avatar.length)\n        remember({\n          type: 'profile',\n          username: String(node.username).slice(0, 80),\n          id,\n          variants: avatar,\n        });\n      for (const value of Object.values(node))\n        if (value && typeof value === 'object') stack.push(value);\n    }\n    publish();\n  }\n\n  function parse(text) {\n    if (typeof text !== 'string' || text.length > MAX_TEXT) return;\n    try {\n      inspect(JSON.parse(text.replace(/^for\\s*\\(;;\\);\\s*/, '')));\n    } catch {\n      /* not JSON */\n    }\n  }\n\n  const originalFetch = window.fetch;\n  window.fetch = function (...args) {\n    const promise = Reflect.apply(originalFetch, this, args);\n    promise.then(\n      (response) => {\n        try {\n          const url = new URL(response.url, location.href);\n          if (\n            url.origin !== location.origin ||\n            !response.headers.get('content-type')?.includes('json')\n          )\n            return;\n          const size = Number(response.headers.get('content-length'));\n          if (size > MAX_TEXT) return;\n          response\n            .clone()\n            .text()\n            .then(parse)\n            .catch(() => {});\n        } catch {\n          /* retain original fetch behavior */\n        }\n      },\n      () => {},\n    );\n    return promise;\n  };\n\n  const send = XMLHttpRequest.prototype.send;\n  XMLHttpRequest.prototype.send = function (...args) {\n    this.addEventListener(\n      'load',\n      () => {\n        try {\n          if (new URL(this.responseURL, location.href).origin !== location.origin) return;\n          if (!this.getResponseHeader('content-type')?.includes('json')) return;\n          if (this.responseType === 'json') inspect(this.response);\n          else if (!this.responseType || this.responseType === 'text') parse(this.responseText);\n        } catch {\n          /* ignore unrelated responses */\n        }\n      },\n      { once: true },\n    );\n    return Reflect.apply(send, this, args);\n  };\n\n  const scanned = new WeakSet();\n  function scanScripts() {\n    for (const script of document.querySelectorAll('script[type=\"application/json\"]')) {\n      if (scanned.has(script)) continue;\n      scanned.add(script);\n      parse(script.textContent);\n    }\n  }\n  document.addEventListener('instaaudio:catalog-request:v1', () => {\n    scanScripts();\n    publish();\n  });\n  document.addEventListener('DOMContentLoaded', scanScripts, { once: true });\n})();\n\n;\n// SPDX-License-Identifier: MIT\n// Copyright (c) 2026 oMoath\n(() => {\n  'use strict';\n  const Core = globalThis.InstaAudioDownloadCore;\n  const pending = new Map();\n  async function readJSON(response) {\n    const text = await response.text();\n    if (text.length > 8 * 1024 * 1024)\n      throw new Error(\n        'Instagram returned too much media data. Open the post directly and try again.',\n      );\n    return JSON.parse(text.replace(/^for\\s*\\(;;\\);\\s*/, ''));\n  }\n\n  function loadedMedia(element) {\n    const found = [];\n    let nearest = null;\n    const seen = new Set();\n    for (\n      let target = element, level = 0;\n      target && target !== document.body && level < 10;\n      target = target.parentElement, level++\n    ) {\n      for (const key of Object.keys(target).filter(\n        (key) => key.startsWith('__reactProps$') || key.startsWith('__reactFiber$'),\n      )) {\n        let fiber = target[key];\n        for (let step = 0; fiber && step < 25; fiber = fiber.return, step++) {\n          if (seen.has(fiber)) break;\n          seen.add(fiber);\n          const values = Core.collect(fiber.memoizedProps || fiber.pendingProps || fiber);\n          if (!nearest && values.length === 1 && values[0].items.length === 1) nearest = values[0];\n          found.push(...values);\n          if (\n            fiber.stateNode instanceof Element &&\n            fiber.stateNode.matches('article,[role=\"dialog\"]')\n          )\n            break;\n          if (!key.startsWith('__reactFiber$')) break;\n        }\n      }\n      if (target.matches('article,[role=\"dialog\"]')) break;\n    }\n    return { found, nearest };\n  }\n\n  async function info(id) {\n    if (!/^\\d{1,30}$/.test(id)) return null;\n    if (pending.has(id)) return pending.get(id);\n    const promise = (async () => {\n      const response = await fetch(`/api/v1/media/${id}/info/`, {\n        method: 'GET',\n        credentials: 'same-origin',\n        signal: AbortSignal.timeout(12000),\n        headers: { 'X-IG-App-ID': '936619743392459', 'X-Requested-With': 'XMLHttpRequest' },\n      });\n      if (!response.ok) {\n        const error = new Error(\n          response.status === 429\n            ? 'Instagram is limiting requests. Try again later.'\n            : [401, 403].includes(response.status)\n              ? 'Instagram didn’t allow this media request. Refresh the page and check your sign-in.'\n              : `Media lookup failed (${response.status}).`,\n        );\n        error.status = response.status;\n        throw error;\n      }\n      try {\n        return await readJSON(response);\n      } catch {\n        throw new Error('Instagram didn’t return media data. Refresh the page and try again.');\n      }\n    })();\n    pending.set(id, promise);\n    try {\n      return await promise;\n    } finally {\n      pending.delete(id);\n    }\n  }\n\n  function pageToken() {\n    for (const script of document.scripts) {\n      if (script.textContent.length > 8 * 1024 * 1024) continue;\n      const match =\n        script.textContent.match(/\"DTSGInitialData\",\\[\\],\\{\"token\":\"([^\"]+)\"/) ||\n        script.textContent.match(/\"dtsg\":\\s*\\{\\s*\"token\":\"([^\"]+)\"/);\n      if (match) return match[1];\n    }\n    return '';\n  }\n\n  async function graphPost(code, token) {\n    // On-demand exact-post lookup, adapted from the linked downloader. Session\n    // tokens stay in the page world and are sent only back to Instagram.\n    const csrf =\n      document.cookie\n        .split(';')\n        .map((item) => item.trim())\n        .find((item) => item.startsWith('csrftoken='))\n        ?.slice(10) || '';\n    const response = await fetch('/api/graphql', {\n      method: 'POST',\n      credentials: 'same-origin',\n      signal: AbortSignal.timeout(12000),\n      headers: {\n        'Content-Type': 'application/x-www-form-urlencoded',\n        'X-IG-App-ID': '936619743392459',\n        'X-FB-Friendly-Name': 'PolarisPostActionLoadPostQueryShortcodeQuery',\n        ...(csrf ? { 'X-CSRFToken': csrf } : {}),\n      },\n      body: new URLSearchParams({\n        fb_dtsg: token,\n        fb_api_caller_class: 'RelayModern',\n        fb_api_req_friendly_name: 'PolarisPostActionLoadPostQueryShortcodeQuery',\n        doc_id: '40696356010007768',\n        variables: JSON.stringify({\n          shortcode: code,\n          __relay_internal__pv__PolarisLinksInMediaEnabledrelayprovider: true,\n          __relay_internal__pv__PolarisMultiCaptionCarouselEnabledrelayprovider: false,\n        }),\n        server_timestamps: 'true',\n      }),\n    });\n    if ([401, 403, 429].includes(response.status)) {\n      const error = new Error(\n        response.status === 429\n          ? 'Instagram is limiting requests. Try again later.'\n          : 'Instagram didn’t allow this media request. Refresh the page and check your sign-in.',\n      );\n      error.status = response.status;\n      throw error;\n    }\n    if (!response.ok) return null;\n    try {\n      return await readJSON(response);\n    } catch {\n      return null;\n    }\n  }\n\n  document.addEventListener('instaaudio:resolve:v1', async (event) => {\n    let request;\n    try {\n      request = JSON.parse(event.detail);\n    } catch {\n      return;\n    }\n    if (!/^[a-z0-9-]{1,80}$/i.test(request.requestId || '')) return;\n    const element = document.querySelector(`[data-instaaudio-resolve=\"${request.requestId}\"]`);\n    if (!element || !element.matches('img,video')) return;\n    const context = {\n      code: /^[A-Za-z0-9_-]{1,40}$/.test(request.code || '') ? request.code : '',\n      id: /^\\d{1,30}$/.test(request.id || '') ? request.id : '',\n      src: element.currentSrc || element.src || '',\n      poster:\n        element.poster || (element.tagName === 'IMG' ? element.currentSrc || element.src : ''),\n    };\n    let expectedKind = element.tagName === 'VIDEO' ? 'video' : '';\n    const usable = (post) =>\n      post &&\n      !post.incomplete &&\n      (!expectedKind ||\n        post.items.some((item) => item.kind === expectedKind && item.variants.length));\n    const reply = (result) =>\n      document.dispatchEvent(\n        new CustomEvent('instaaudio:resolved:v1', {\n          detail: JSON.stringify({ requestId: request.requestId, kind: expectedKind, ...result }),\n        }),\n      );\n    try {\n      const { found: loaded, nearest } = loadedMedia(element);\n      const available = [...loaded, ...(globalThis.InstaAudioGetLoadedPosts?.() || [])];\n      const active =\n        loaded.find(\n          (post) =>\n            post.items.length === 1 &&\n            (context.id\n              ? Core.matches(post, context)\n              : Core.sameURL(post.items[0].poster, element.poster) || Core.matches(post, context)),\n        ) || nearest;\n      const lookup = { ...context, id: context.id || Core.shortcodeID(context.code) };\n      const exact = available.filter((post) => Core.matches(post, lookup));\n      // A thumbnail snapshot may arrive before the video URLs. For a single\n      // post, explicit video metadata is stronger evidence than that snapshot.\n      if (\n        !expectedKind &&\n        !exact.some((post) => post.expectedCount > 1) &&\n        exact.some((post) => post.items.length === 1 && post.items[0].kind === 'video')\n      )\n        expectedKind = 'video';\n      const match = (\n        exact.length\n          ? exact\n          : available.filter(\n              (post) =>\n                !context.code &&\n                !context.id &&\n                active &&\n                post.items.some(\n                  (item) => item.id && Core.baseID(item.id) === Core.baseID(active.id),\n                ),\n            )\n      ).sort((a, b) => Number(usable(b)) - Number(usable(a)) || b.items.length - a.items.length)[0];\n      if (!expectedKind && match?.items.length === 1 && match.items[0].kind === 'video')\n        expectedKind = 'video';\n      if (usable(match)) {\n        const activeId =\n          active &&\n          match.items.some((item) => Core.baseID(item.id) === Core.baseID(active.items[0]?.id))\n            ? active.items[0].id\n            : context.id;\n        reply({ ok: true, post: match, activeId });\n        return;\n      }\n      // Without a DOM permalink, a directly attached React media object is\n      // still tied to this exact player; never pick arbitrary page metadata.\n      if (!context.code && !context.id && usable(nearest)) {\n        reply({ ok: true, post: nearest, activeId: nearest.items[0].id });\n        return;\n      }\n      const id = context.id || Core.shortcodeID(context.code);\n      const token = context.code ? pageToken() : '';\n      if (!id && !token && !match?.id) {\n        reply({\n          ok: false,\n          error: 'Couldn’t identify this media. Open the post or story directly and try again.',\n        });\n        return;\n      }\n      const graph = token ? await graphPost(context.code, token) : null;\n      const graphResult =\n        graph &&\n        Core.collect(graph)\n          .filter((post) => Core.matches(post, { ...context, id }))\n          .sort((a, b) => b.items.length - a.items.length)[0];\n      if (usable(graphResult)) {\n        reply({ ok: true, post: graphResult, activeId: context.id || '' });\n        return;\n      }\n      const json = await info(Core.baseID(match?.id || graphResult?.id || id));\n      const posts = Core.collect(json);\n      const post = posts\n        .filter((post) => Core.matches(post, { ...context, id: id || Core.baseID(match?.id) }))\n        .sort(\n          (a, b) => Number(usable(b)) - Number(usable(a)) || b.items.length - a.items.length,\n        )[0];\n      const result = [post, graphResult, match].find(\n        (candidate) =>\n          candidate &&\n          (!expectedKind ||\n            candidate.items.some((item) => item.kind === expectedKind && item.variants.length)),\n      );\n      reply(\n        result\n          ? { ok: true, post: result, activeId: context.id || '' }\n          : { ok: false, error: 'Instagram returned no downloadable files for this media.' },\n      );\n    } catch (error) {\n      reply({\n        ok: false,\n        error: error.name === 'TimeoutError' ? 'Media lookup timed out. Try again.' : error.message,\n      });\n    }\n  });\n})();\n\n;document.dispatchEvent(new Event(\"instaaudio:userscript-ready:v1\"));";
    const readyEvent = "instaaudio:userscript-ready:v1";
    const inject = () => new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        document.removeEventListener(readyEvent, done);
        reject(new Error("Page integration could not start. Reload Instagram and check userscript site access."));
      }, 3e3);
      const done = () => {
        clearTimeout(timer);
        document.removeEventListener(readyEvent, done);
        resolve();
      };
      document.addEventListener(readyEvent, done);
      try {
        const script = GM_addElement(document.documentElement, "script", { textContent: pageSource });
        if (!script) throw new Error("The userscript manager could not inject the page integration.");
        script.remove();
      } catch (error) {
        clearTimeout(timer);
        document.removeEventListener(readyEvent, done);
        reject(error);
      }
    });
    const waitFor = (test) => new Promise((resolve) => {
      if (test()) {
        resolve();
        return;
      }
      const observer = new MutationObserver(() => {
        if (test()) {
          observer.disconnect();
          resolve();
        }
      });
      observer.observe(document, { childList: true, subtree: true });
    });
    waitFor(() => document.documentElement).then(inject).then(() => waitFor(() => document.body)).then(mount).catch((error) => console.error("[Instagram Audio & Media Tools]", error.message));
  }
})();
