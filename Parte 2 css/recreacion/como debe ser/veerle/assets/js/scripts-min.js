/*! jQuery v3.4.1 | (c) JS Foundation and other contributors | jquery.org/license */
!function(t, e) {
    "use strict";
    "object" == typeof module && "object" == typeof module.exports ? module.exports = t.document ? e(t, !0) : function(t) {
        if (!t.document)
            throw new Error("jQuery requires a window with a document");
        return e(t)
    }
    : e(t)
}("undefined" != typeof window ? window : this, (function(t, e) {
    "use strict";
    function r(t, e, r) {
        var i, n, s = (r = r || Q).createElement("script");
        if (s.text = t,
        e)
            for (i in ut)
                (n = e[i] || e.getAttribute && e.getAttribute(i)) && s.setAttribute(i, n);
        r.head.appendChild(s).parentNode.removeChild(s)
    }
    function i(t) {
        return null == t ? t + "" : "object" == typeof t || "function" == typeof t ? st[at.call(t)] || "object" : typeof t
    }
    function n(t) {
        var e = !!t && "length"in t && t.length
          , r = i(t);
        return !ct(t) && !ft(t) && ("array" === r || 0 === e || "number" == typeof e && 0 < e && e - 1 in t)
    }
    function s(t, e) {
        return t.nodeName && t.nodeName.toLowerCase() === e.toLowerCase()
    }
    function a(t, e, r) {
        return ct(e) ? mt.grep(t, (function(t, i) {
            return !!e.call(t, i, t) !== r
        }
        )) : e.nodeType ? mt.grep(t, (function(t) {
            return t === e !== r
        }
        )) : "string" != typeof e ? mt.grep(t, (function(t) {
            return -1 < nt.call(e, t) !== r
        }
        )) : mt.filter(e, t, r)
    }
    function o(t, e) {
        for (; (t = t[e]) && 1 !== t.nodeType; )
            ;
        return t
    }
    function l(t) {
        return t
    }
    function h(t) {
        throw t
    }
    function p(t, e, r, i) {
        var n;
        try {
            t && ct(n = t.promise) ? n.call(t).done(e).fail(r) : t && ct(n = t.then) ? n.call(t, e, r) : e.apply(void 0, [t].slice(i))
        } catch (t) {
            r.apply(void 0, [t])
        }
    }
    function c() {
        Q.removeEventListener("DOMContentLoaded", c),
        t.removeEventListener("load", c),
        mt.ready()
    }
    function f(t, e) {
        return e.toUpperCase()
    }
    function u(t) {
        return t.replace(_t, "ms-").replace(Dt, f)
    }
    function d() {
        this.expando = mt.expando + d.uid++
    }
    function m(t, e, r) {
        var i, n;
        if (void 0 === r && 1 === t.nodeType)
            if (i = "data-" + e.replace(Rt, "-$&").toLowerCase(),
            "string" == typeof (r = t.getAttribute(i))) {
                try {
                    r = "true" === (n = r) || "false" !== n && ("null" === n ? null : n === +n + "" ? +n : Vt.test(n) ? JSON.parse(n) : n)
                } catch (t) {}
                It.set(t, e, r)
            } else
                r = void 0;
        return r
    }
    function g(t, e, r, i) {
        var n, s, a = 20, o = i ? function() {
            return i.cur()
        }
        : function() {
            return mt.css(t, e, "")
        }
        , l = o(), h = r && r[3] || (mt.cssNumber[e] ? "" : "px"), p = t.nodeType && (mt.cssNumber[e] || "px" !== h && +l) && Lt.exec(mt.css(t, e));
        if (p && p[3] !== h) {
            for (l /= 2,
            h = h || p[3],
            p = +l || 1; a--; )
                mt.style(t, e, p + h),
                (1 - s) * (1 - (s = o() / l || .5)) <= 0 && (a = 0),
                p /= s;
            p *= 2,
            mt.style(t, e, p + h),
            r = r || []
        }
        return r && (p = +p || +l || 0,
        n = r[1] ? p + (r[1] + 1) * r[2] : +r[2],
        i && (i.unit = h,
        i.start = p,
        i.end = n)),
        n
    }
    function y(t, e) {
        for (var r, i, n, s, a, o, l, h = [], p = 0, c = t.length; p < c; p++)
            (i = t[p]).style && (r = i.style.display,
            e ? ("none" === r && (h[p] = Ft.get(i, "display") || null,
            h[p] || (i.style.display = "")),
            "" === i.style.display && Ht(i) && (h[p] = (l = a = s = void 0,
            a = (n = i).ownerDocument,
            o = n.nodeName,
            (l = qt[o]) || (s = a.body.appendChild(a.createElement(o)),
            l = mt.css(s, "display"),
            s.parentNode.removeChild(s),
            "none" === l && (l = "block"),
            qt[o] = l)))) : "none" !== r && (h[p] = "none",
            Ft.set(i, "display", r)));
        for (p = 0; p < c; p++)
            null != h[p] && (t[p].style.display = h[p]);
        return t
    }
    function v(t, e) {
        var r;
        return r = void 0 !== t.getElementsByTagName ? t.getElementsByTagName(e || "*") : void 0 !== t.querySelectorAll ? t.querySelectorAll(e || "*") : [],
        void 0 === e || e && s(t, e) ? mt.merge([t], r) : r
    }
    function b(t, e) {
        for (var r = 0, i = t.length; r < i; r++)
            Ft.set(t[r], "globalEval", !e || Ft.get(e[r], "globalEval"))
    }
    function x(t, e, r, n, s) {
        for (var a, o, l, h, p, c, f = e.createDocumentFragment(), u = [], d = 0, m = t.length; d < m; d++)
            if ((a = t[d]) || 0 === a)
                if ("object" === i(a))
                    mt.merge(u, a.nodeType ? [a] : a);
                else if (Kt.test(a)) {
                    for (o = o || f.appendChild(e.createElement("div")),
                    l = ($t.exec(a) || ["", ""])[1].toLowerCase(),
                    h = Yt[l] || Yt._default,
                    o.innerHTML = h[1] + mt.htmlPrefilter(a) + h[2],
                    c = h[0]; c--; )
                        o = o.lastChild;
                    mt.merge(u, o.childNodes),
                    (o = f.firstChild).textContent = ""
                } else
                    u.push(e.createTextNode(a));
        for (f.textContent = "",
        d = 0; a = u[d++]; )
            if (n && -1 < mt.inArray(a, n))
                s && s.push(a);
            else if (p = zt(a),
            o = v(f.appendChild(a), "script"),
            p && b(o),
            r)
                for (c = 0; a = o[c++]; )
                    Xt.test(a.type || "") && r.push(a);
        return f
    }
    function S() {
        return !0
    }
    function P() {
        return !1
    }
    function E(t, e) {
        return t === function() {
            try {
                return Q.activeElement
            } catch (t) {}
        }() == ("focus" === e)
    }
    function C(t, e, r, i, n, s) {
        var a, o;
        if ("object" == typeof e) {
            for (o in "string" != typeof r && (i = i || r,
            r = void 0),
            e)
                C(t, o, r, i, e[o], s);
            return t
        }
        if (null == i && null == n ? (n = r,
        i = r = void 0) : null == n && ("string" == typeof r ? (n = i,
        i = void 0) : (n = i,
        i = r,
        r = void 0)),
        !1 === n)
            n = P;
        else if (!n)
            return t;
        return 1 === s && (a = n,
        (n = function(t) {
            return mt().off(t),
            a.apply(this, arguments)
        }
        ).guid = a.guid || (a.guid = mt.guid++)),
        t.each((function() {
            mt.event.add(this, e, n, i, r)
        }
        ))
    }
    function T(t, e, r) {
        r ? (Ft.set(t, e, !1),
        mt.event.add(t, e, {
            namespace: !1,
            handler: function(t) {
                var i, n, s = Ft.get(this, e);
                if (1 & t.isTrigger && this[e]) {
                    if (s.length)
                        (mt.event.special[e] || {}).delegateType && t.stopPropagation();
                    else if (s = et.call(arguments),
                    Ft.set(this, e, s),
                    i = r(this, e),
                    this[e](),
                    s !== (n = Ft.get(this, e)) || i ? Ft.set(this, e, !1) : n = {},
                    s !== n)
                        return t.stopImmediatePropagation(),
                        t.preventDefault(),
                        n.value
                } else
                    s.length && (Ft.set(this, e, {
                        value: mt.event.trigger(mt.extend(s[0], mt.Event.prototype), s.slice(1), this)
                    }),
                    t.stopImmediatePropagation())
            }
        })) : void 0 === Ft.get(t, e) && mt.event.add(t, e, S)
    }
    function w(t, e) {
        return s(t, "table") && s(11 !== e.nodeType ? e : e.firstChild, "tr") && mt(t).children("tbody")[0] || t
    }
    function A(t) {
        return t.type = (null !== t.getAttribute("type")) + "/" + t.type,
        t
    }
    function k(t) {
        return "true/" === (t.type || "").slice(0, 5) ? t.type = t.type.slice(5) : t.removeAttribute("type"),
        t
    }
    function _(t, e) {
        var r, i, n, s, a, o, l, h;
        if (1 === e.nodeType) {
            if (Ft.hasData(t) && (s = Ft.access(t),
            a = Ft.set(e, s),
            h = s.events))
                for (n in delete a.handle,
                a.events = {},
                h)
                    for (r = 0,
                    i = h[n].length; r < i; r++)
                        mt.event.add(e, n, h[n][r]);
            It.hasData(t) && (o = It.access(t),
            l = mt.extend({}, o),
            It.set(e, l))
        }
    }
    function D(t, e, i, n) {
        e = rt.apply([], e);
        var s, a, o, l, h, p, c = 0, f = t.length, u = f - 1, d = e[0], m = ct(d);
        if (m || 1 < f && "string" == typeof d && !pt.checkClone && ie.test(d))
            return t.each((function(r) {
                var s = t.eq(r);
                m && (e[0] = d.call(this, r, s.html())),
                D(s, e, i, n)
            }
            ));
        if (f && (a = (s = x(e, t[0].ownerDocument, !1, t, n)).firstChild,
        1 === s.childNodes.length && (s = a),
        a || n)) {
            for (l = (o = mt.map(v(s, "script"), A)).length; c < f; c++)
                h = s,
                c !== u && (h = mt.clone(h, !0, !0),
                l && mt.merge(o, v(h, "script"))),
                i.call(t[c], h, c);
            if (l)
                for (p = o[o.length - 1].ownerDocument,
                mt.map(o, k),
                c = 0; c < l; c++)
                    h = o[c],
                    Xt.test(h.type || "") && !Ft.access(h, "globalEval") && mt.contains(p, h) && (h.src && "module" !== (h.type || "").toLowerCase() ? mt._evalUrl && !h.noModule && mt._evalUrl(h.src, {
                        nonce: h.nonce || h.getAttribute("nonce")
                    }) : r(h.textContent.replace(ne, ""), h, p))
        }
        return t
    }
    function M(t, e, r) {
        for (var i, n = e ? mt.filter(e, t) : t, s = 0; null != (i = n[s]); s++)
            r || 1 !== i.nodeType || mt.cleanData(v(i)),
            i.parentNode && (r && zt(i) && b(v(i, "script")),
            i.parentNode.removeChild(i));
        return t
    }
    function F(t, e, r) {
        var i, n, s, a, o = t.style;
        return (r = r || ae(t)) && ("" !== (a = r.getPropertyValue(e) || r[e]) || zt(t) || (a = mt.style(t, e)),
        !pt.pixelBoxStyles() && se.test(a) && oe.test(e) && (i = o.width,
        n = o.minWidth,
        s = o.maxWidth,
        o.minWidth = o.maxWidth = o.width = a,
        a = r.width,
        o.width = i,
        o.minWidth = n,
        o.maxWidth = s)),
        void 0 !== a ? a + "" : a
    }
    function I(t, e) {
        return {
            get: function() {
                if (!t())
                    return (this.get = e).apply(this, arguments);
                delete this.get
            }
        }
    }
    function V(t) {
        var e;
        return mt.cssProps[t] || pe[t] || (t in he ? t : pe[t] = function(t) {
            for (var e = t[0].toUpperCase() + t.slice(1), r = le.length; r--; )
                if ((t = le[r] + e)in he)
                    return t
        }(t) || t)
    }
    function R(t, e, r) {
        var i = Lt.exec(e);
        return i ? Math.max(0, i[2] - (r || 0)) + (i[3] || "px") : e
    }
    function B(t, e, r, i, n, s) {
        var a = "width" === e ? 1 : 0
          , o = 0
          , l = 0;
        if (r === (i ? "border" : "content"))
            return 0;
        for (; a < 4; a += 2)
            "margin" === r && (l += mt.css(t, r + Nt[a], !0, n)),
            i ? ("content" === r && (l -= mt.css(t, "padding" + Nt[a], !0, n)),
            "margin" !== r && (l -= mt.css(t, "border" + Nt[a] + "Width", !0, n))) : (l += mt.css(t, "padding" + Nt[a], !0, n),
            "padding" !== r ? l += mt.css(t, "border" + Nt[a] + "Width", !0, n) : o += mt.css(t, "border" + Nt[a] + "Width", !0, n));
        return !i && 0 <= s && (l += Math.max(0, Math.ceil(t["offset" + e[0].toUpperCase() + e.slice(1)] - s - l - o - .5)) || 0),
        l
    }
    function L(t, e, r) {
        var i = ae(t)
          , n = (!pt.boxSizingReliable() || r) && "border-box" === mt.css(t, "boxSizing", !1, i)
          , s = n
          , a = F(t, e, i)
          , o = "offset" + e[0].toUpperCase() + e.slice(1);
        if (se.test(a)) {
            if (!r)
                return a;
            a = "auto"
        }
        return (!pt.boxSizingReliable() && n || "auto" === a || !parseFloat(a) && "inline" === mt.css(t, "display", !1, i)) && t.getClientRects().length && (n = "border-box" === mt.css(t, "boxSizing", !1, i),
        (s = o in t) && (a = t[o])),
        (a = parseFloat(a) || 0) + B(t, e, r || (n ? "border" : "content"), s, i, a) + "px"
    }
    function N(t, e, r, i, n) {
        return new N.prototype.init(t,e,r,i,n)
    }
    function O() {
        ge && (!1 === Q.hidden && t.requestAnimationFrame ? t.requestAnimationFrame(O) : t.setTimeout(O, mt.fx.interval),
        mt.fx.tick())
    }
    function z() {
        return t.setTimeout((function() {
            me = void 0
        }
        )),
        me = Date.now()
    }
    function G(t, e) {
        var r, i = 0, n = {
            height: t
        };
        for (e = e ? 1 : 0; i < 4; i += 2 - e)
            n["margin" + (r = Nt[i])] = n["padding" + r] = t;
        return e && (n.opacity = n.width = t),
        n
    }
    function H(t, e, r) {
        for (var i, n = (j.tweeners[e] || []).concat(j.tweeners["*"]), s = 0, a = n.length; s < a; s++)
            if (i = n[s].call(r, e, t))
                return i
    }
    function j(t, e, r) {
        var i, n, s = 0, a = j.prefilters.length, o = mt.Deferred().always((function() {
            delete l.elem
        }
        )), l = function() {
            if (n)
                return !1;
            for (var e = me || z(), r = Math.max(0, h.startTime + h.duration - e), i = 1 - (r / h.duration || 0), s = 0, a = h.tweens.length; s < a; s++)
                h.tweens[s].run(i);
            return o.notifyWith(t, [h, i, r]),
            i < 1 && a ? r : (a || o.notifyWith(t, [h, 1, 0]),
            o.resolveWith(t, [h]),
            !1)
        }, h = o.promise({
            elem: t,
            props: mt.extend({}, e),
            opts: mt.extend(!0, {
                specialEasing: {},
                easing: mt.easing._default
            }, r),
            originalProperties: e,
            originalOptions: r,
            startTime: me || z(),
            duration: r.duration,
            tweens: [],
            createTween: function(e, r) {
                var i = mt.Tween(t, h.opts, e, r, h.opts.specialEasing[e] || h.opts.easing);
                return h.tweens.push(i),
                i
            },
            stop: function(e) {
                var r = 0
                  , i = e ? h.tweens.length : 0;
                if (n)
                    return this;
                for (n = !0; r < i; r++)
                    h.tweens[r].run(1);
                return e ? (o.notifyWith(t, [h, 1, 0]),
                o.resolveWith(t, [h, e])) : o.rejectWith(t, [h, e]),
                this
            }
        }), p = h.props;
        for (function(t, e) {
            var r, i, n, s, a;
            for (r in t)
                if (n = e[i = u(r)],
                s = t[r],
                Array.isArray(s) && (n = s[1],
                s = t[r] = s[0]),
                r !== i && (t[i] = s,
                delete t[r]),
                (a = mt.cssHooks[i]) && "expand"in a)
                    for (r in s = a.expand(s),
                    delete t[i],
                    s)
                        r in t || (t[r] = s[r],
                        e[r] = n);
                else
                    e[i] = n
        }(p, h.opts.specialEasing); s < a; s++)
            if (i = j.prefilters[s].call(h, t, p, h.opts))
                return ct(i.stop) && (mt._queueHooks(h.elem, h.opts.queue).stop = i.stop.bind(i)),
                i;
        return mt.map(p, H, h),
        ct(h.opts.start) && h.opts.start.call(t, h),
        h.progress(h.opts.progress).done(h.opts.done, h.opts.complete).fail(h.opts.fail).always(h.opts.always),
        mt.fx.timer(mt.extend(l, {
            elem: t,
            anim: h,
            queue: h.opts.queue
        })),
        h
    }
    function q(t) {
        return (t.match(wt) || []).join(" ")
    }
    function W(t) {
        return t.getAttribute && t.getAttribute("class") || ""
    }
    function X(t) {
        return Array.isArray(t) ? t : "string" == typeof t && t.match(wt) || []
    }
    function Y(t, e, r, n) {
        var s;
        if (Array.isArray(e))
            mt.each(e, (function(e, i) {
                r || Me.test(t) ? n(t, i) : Y(t + "[" + ("object" == typeof i && null != i ? e : "") + "]", i, r, n)
            }
            ));
        else if (r || "object" !== i(e))
            n(t, e);
        else
            for (s in e)
                Y(t + "[" + s + "]", e[s], r, n)
    }
    function U(t) {
        return function(e, r) {
            "string" != typeof e && (r = e,
            e = "*");
            var i, n = 0, s = e.toLowerCase().match(wt) || [];
            if (ct(r))
                for (; i = s[n++]; )
                    "+" === i[0] ? (i = i.slice(1) || "*",
                    (t[i] = t[i] || []).unshift(r)) : (t[i] = t[i] || []).push(r)
        }
    }
    function Z(t, e, r, i) {
        function n(o) {
            var l;
            return s[o] = !0,
            mt.each(t[o] || [], (function(t, o) {
                var h = o(e, r, i);
                return "string" != typeof h || a || s[h] ? a ? !(l = h) : void 0 : (e.dataTypes.unshift(h),
                n(h),
                !1)
            }
            )),
            l
        }
        var s = {}
          , a = t === He;
        return n(e.dataTypes[0]) || !s["*"] && n("*")
    }
    function K(t, e) {
        var r, i, n = mt.ajaxSettings.flatOptions || {};
        for (r in e)
            void 0 !== e[r] && ((n[r] ? t : i || (i = {}))[r] = e[r]);
        return i && mt.extend(!0, t, i),
        t
    }
    var J = []
      , Q = t.document
      , tt = Object.getPrototypeOf
      , et = J.slice
      , rt = J.concat
      , it = J.push
      , nt = J.indexOf
      , st = {}
      , at = st.toString
      , ot = st.hasOwnProperty
      , lt = ot.toString
      , ht = lt.call(Object)
      , pt = {}
      , ct = function(t) {
        return "function" == typeof t && "number" != typeof t.nodeType
    }
      , ft = function(t) {
        return null != t && t === t.window
    }
      , ut = {
        type: !0,
        src: !0,
        nonce: !0,
        noModule: !0
    }
      , dt = "3.4.1"
      , mt = function(t, e) {
        return new mt.fn.init(t,e)
    }
      , gt = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;
    mt.fn = mt.prototype = {
        jquery: dt,
        constructor: mt,
        length: 0,
        toArray: function() {
            return et.call(this)
        },
        get: function(t) {
            return null == t ? et.call(this) : t < 0 ? this[t + this.length] : this[t]
        },
        pushStack: function(t) {
            var e = mt.merge(this.constructor(), t);
            return e.prevObject = this,
            e
        },
        each: function(t) {
            return mt.each(this, t)
        },
        map: function(t) {
            return this.pushStack(mt.map(this, (function(e, r) {
                return t.call(e, r, e)
            }
            )))
        },
        slice: function() {
            return this.pushStack(et.apply(this, arguments))
        },
        first: function() {
            return this.eq(0)
        },
        last: function() {
            return this.eq(-1)
        },
        eq: function(t) {
            var e = this.length
              , r = +t + (t < 0 ? e : 0);
            return this.pushStack(0 <= r && r < e ? [this[r]] : [])
        },
        end: function() {
            return this.prevObject || this.constructor()
        },
        push: it,
        sort: J.sort,
        splice: J.splice
    },
    mt.extend = mt.fn.extend = function(t) {
        var e, r, i, n, s, a, o = t || {}, l = 1, h = arguments.length, p = !1;
        for ("boolean" == typeof o && (p = o,
        o = arguments[l] || {},
        l++),
        "object" == typeof o || ct(o) || (o = {}),
        l === h && (o = this,
        l--); l < h; l++)
            if (null != (e = arguments[l]))
                for (r in e)
                    n = e[r],
                    "__proto__" !== r && o !== n && (p && n && (mt.isPlainObject(n) || (s = Array.isArray(n))) ? (i = o[r],
                    a = s && !Array.isArray(i) ? [] : s || mt.isPlainObject(i) ? i : {},
                    s = !1,
                    o[r] = mt.extend(p, a, n)) : void 0 !== n && (o[r] = n));
        return o
    }
    ,
    mt.extend({
        expando: "jQuery" + (dt + Math.random()).replace(/\D/g, ""),
        isReady: !0,
        error: function(t) {
            throw new Error(t)
        },
        noop: function() {},
        isPlainObject: function(t) {
            var e, r;
            return !(!t || "[object Object]" !== at.call(t) || (e = tt(t)) && ("function" != typeof (r = ot.call(e, "constructor") && e.constructor) || lt.call(r) !== ht))
        },
        isEmptyObject: function(t) {
            var e;
            for (e in t)
                return !1;
            return !0
        },
        globalEval: function(t, e) {
            r(t, {
                nonce: e && e.nonce
            })
        },
        each: function(t, e) {
            var r, i = 0;
            if (n(t))
                for (r = t.length; i < r && !1 !== e.call(t[i], i, t[i]); i++)
                    ;
            else
                for (i in t)
                    if (!1 === e.call(t[i], i, t[i]))
                        break;
            return t
        },
        trim: function(t) {
            return null == t ? "" : (t + "").replace(gt, "")
        },
        makeArray: function(t, e) {
            var r = e || [];
            return null != t && (n(Object(t)) ? mt.merge(r, "string" == typeof t ? [t] : t) : it.call(r, t)),
            r
        },
        inArray: function(t, e, r) {
            return null == e ? -1 : nt.call(e, t, r)
        },
        merge: function(t, e) {
            for (var r = +e.length, i = 0, n = t.length; i < r; i++)
                t[n++] = e[i];
            return t.length = n,
            t
        },
        grep: function(t, e, r) {
            for (var i = [], n = 0, s = t.length, a = !r; n < s; n++)
                !e(t[n], n) !== a && i.push(t[n]);
            return i
        },
        map: function(t, e, r) {
            var i, s, a = 0, o = [];
            if (n(t))
                for (i = t.length; a < i; a++)
                    null != (s = e(t[a], a, r)) && o.push(s);
            else
                for (a in t)
                    null != (s = e(t[a], a, r)) && o.push(s);
            return rt.apply([], o)
        },
        guid: 1,
        support: pt
    }),
    "function" == typeof Symbol && (mt.fn[Symbol.iterator] = J[Symbol.iterator]),
    mt.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), (function(t, e) {
        st["[object " + e + "]"] = e.toLowerCase()
    }
    ));
    var yt = function(t) {
        function e(t, e, r, i) {
            var n, s, a, o, l, h, p, f = e && e.ownerDocument, d = e ? e.nodeType : 9;
            if (r = r || [],
            "string" != typeof t || !t || 1 !== d && 9 !== d && 11 !== d)
                return r;
            if (!i && ((e ? e.ownerDocument || e : O) !== M && D(e),
            e = e || M,
            I)) {
                if (11 !== d && (l = yt.exec(t)))
                    if (n = l[1]) {
                        if (9 === d) {
                            if (!(a = e.getElementById(n)))
                                return r;
                            if (a.id === n)
                                return r.push(a),
                                r
                        } else if (f && (a = f.getElementById(n)) && L(e, a) && a.id === n)
                            return r.push(a),
                            r
                    } else {
                        if (l[2])
                            return J.apply(r, e.getElementsByTagName(t)),
                            r;
                        if ((n = l[3]) && x.getElementsByClassName && e.getElementsByClassName)
                            return J.apply(r, e.getElementsByClassName(n)),
                            r
                    }
                if (x.qsa && !W[t + " "] && (!V || !V.test(t)) && (1 !== d || "object" !== e.nodeName.toLowerCase())) {
                    if (p = t,
                    f = e,
                    1 === d && ht.test(t)) {
                        for ((o = e.getAttribute("id")) ? o = o.replace(St, Pt) : e.setAttribute("id", o = N),
                        s = (h = C(t)).length; s--; )
                            h[s] = "#" + o + " " + u(h[s]);
                        p = h.join(","),
                        f = vt.test(t) && c(e.parentNode) || e
                    }
                    try {
                        return J.apply(r, f.querySelectorAll(p)),
                        r
                    } catch (e) {
                        W(t, !0)
                    } finally {
                        o === N && e.removeAttribute("id")
                    }
                }
            }
            return w(t.replace(at, "$1"), e, r, i)
        }
        function r() {
            var t = [];
            return function e(r, i) {
                return t.push(r + " ") > S.cacheLength && delete e[t.shift()],
                e[r + " "] = i
            }
        }
        function i(t) {
            return t[N] = !0,
            t
        }
        function n(t) {
            var e = M.createElement("fieldset");
            try {
                return !!t(e)
            } catch (t) {
                return !1
            } finally {
                e.parentNode && e.parentNode.removeChild(e),
                e = null
            }
        }
        function s(t, e) {
            for (var r = t.split("|"), i = r.length; i--; )
                S.attrHandle[r[i]] = e
        }
        function a(t, e) {
            var r = e && t
              , i = r && 1 === t.nodeType && 1 === e.nodeType && t.sourceIndex - e.sourceIndex;
            if (i)
                return i;
            if (r)
                for (; r = r.nextSibling; )
                    if (r === e)
                        return -1;
            return t ? 1 : -1
        }
        function o(t) {
            return function(e) {
                return "input" === e.nodeName.toLowerCase() && e.type === t
            }
        }
        function l(t) {
            return function(e) {
                var r = e.nodeName.toLowerCase();
                return ("input" === r || "button" === r) && e.type === t
            }
        }
        function h(t) {
            return function(e) {
                return "form"in e ? e.parentNode && !1 === e.disabled ? "label"in e ? "label"in e.parentNode ? e.parentNode.disabled === t : e.disabled === t : e.isDisabled === t || e.isDisabled !== !t && Ct(e) === t : e.disabled === t : "label"in e && e.disabled === t
            }
        }
        function p(t) {
            return i((function(e) {
                return e = +e,
                i((function(r, i) {
                    for (var n, s = t([], r.length, e), a = s.length; a--; )
                        r[n = s[a]] && (r[n] = !(i[n] = r[n]))
                }
                ))
            }
            ))
        }
        function c(t) {
            return t && void 0 !== t.getElementsByTagName && t
        }
        function f() {}
        function u(t) {
            for (var e = 0, r = t.length, i = ""; e < r; e++)
                i += t[e].value;
            return i
        }
        function d(t, e, r) {
            var i = e.dir
              , n = e.next
              , s = n || i
              , a = r && "parentNode" === s
              , o = G++;
            return e.first ? function(e, r, n) {
                for (; e = e[i]; )
                    if (1 === e.nodeType || a)
                        return t(e, r, n);
                return !1
            }
            : function(e, r, l) {
                var h, p, c, f = [z, o];
                if (l) {
                    for (; e = e[i]; )
                        if ((1 === e.nodeType || a) && t(e, r, l))
                            return !0
                } else
                    for (; e = e[i]; )
                        if (1 === e.nodeType || a)
                            if (p = (c = e[N] || (e[N] = {}))[e.uniqueID] || (c[e.uniqueID] = {}),
                            n && n === e.nodeName.toLowerCase())
                                e = e[i] || e;
                            else {
                                if ((h = p[s]) && h[0] === z && h[1] === o)
                                    return f[2] = h[2];
                                if ((p[s] = f)[2] = t(e, r, l))
                                    return !0
                            }
                return !1
            }
        }
        function m(t) {
            return 1 < t.length ? function(e, r, i) {
                for (var n = t.length; n--; )
                    if (!t[n](e, r, i))
                        return !1;
                return !0
            }
            : t[0]
        }
        function g(t, e, r, i, n) {
            for (var s, a = [], o = 0, l = t.length, h = null != e; o < l; o++)
                (s = t[o]) && (r && !r(s, i, n) || (a.push(s),
                h && e.push(o)));
            return a
        }
        function y(t, r, n, s, a, o) {
            return s && !s[N] && (s = y(s)),
            a && !a[N] && (a = y(a, o)),
            i((function(i, o, l, h) {
                var p, c, f, u = [], d = [], m = o.length, y = i || function(t, r, i) {
                    for (var n = 0, s = r.length; n < s; n++)
                        e(t, r[n], i);
                    return i
                }(r || "*", l.nodeType ? [l] : l, []), v = !t || !i && r ? y : g(y, u, t, l, h), b = n ? a || (i ? t : m || s) ? [] : o : v;
                if (n && n(v, b, l, h),
                s)
                    for (p = g(b, d),
                    s(p, [], l, h),
                    c = p.length; c--; )
                        (f = p[c]) && (b[d[c]] = !(v[d[c]] = f));
                if (i) {
                    if (a || t) {
                        if (a) {
                            for (p = [],
                            c = b.length; c--; )
                                (f = b[c]) && p.push(v[c] = f);
                            a(null, b = [], p, h)
                        }
                        for (c = b.length; c--; )
                            (f = b[c]) && -1 < (p = a ? tt(i, f) : u[c]) && (i[p] = !(o[p] = f))
                    }
                } else
                    b = g(b === o ? b.splice(m, b.length) : b),
                    a ? a(null, o, b, h) : J.apply(o, b)
            }
            ))
        }
        function v(t) {
            for (var e, r, i, n = t.length, s = S.relative[t[0].type], a = s || S.relative[" "], o = s ? 1 : 0, l = d((function(t) {
                return t === e
            }
            ), a, !0), h = d((function(t) {
                return -1 < tt(e, t)
            }
            ), a, !0), p = [function(t, r, i) {
                var n = !s && (i || r !== A) || ((e = r).nodeType ? l(t, r, i) : h(t, r, i));
                return e = null,
                n
            }
            ]; o < n; o++)
                if (r = S.relative[t[o].type])
                    p = [d(m(p), r)];
                else {
                    if ((r = S.filter[t[o].type].apply(null, t[o].matches))[N]) {
                        for (i = ++o; i < n && !S.relative[t[i].type]; i++)
                            ;
                        return y(1 < o && m(p), 1 < o && u(t.slice(0, o - 1).concat({
                            value: " " === t[o - 2].type ? "*" : ""
                        })).replace(at, "$1"), r, o < i && v(t.slice(o, i)), i < n && v(t = t.slice(i)), i < n && u(t))
                    }
                    p.push(r)
                }
            return m(p)
        }
        var b, x, S, P, E, C, T, w, A, k, _, D, M, F, I, V, R, B, L, N = "sizzle" + 1 * new Date, O = t.document, z = 0, G = 0, H = r(), j = r(), q = r(), W = r(), X = function(t, e) {
            return t === e && (_ = !0),
            0
        }, Y = {}.hasOwnProperty, U = [], Z = U.pop, K = U.push, J = U.push, Q = U.slice, tt = function(t, e) {
            for (var r = 0, i = t.length; r < i; r++)
                if (t[r] === e)
                    return r;
            return -1
        }, et = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", rt = "[\\x20\\t\\r\\n\\f]", it = "(?:\\\\.|[\\w-]|[^\0-\\xa0])+", nt = "\\[" + rt + "*(" + it + ")(?:" + rt + "*([*^$|!~]?=)" + rt + "*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + it + "))|)" + rt + "*\\]", $ = ":(" + it + ")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|" + nt + ")*)|.*)\\)|)", st = new RegExp(rt + "+","g"), at = new RegExp("^" + rt + "+|((?:^|[^\\\\])(?:\\\\.)*)" + rt + "+$","g"), ot = new RegExp("^" + rt + "*," + rt + "*"), lt = new RegExp("^" + rt + "*([>+~]|" + rt + ")" + rt + "*"), ht = new RegExp(rt + "|>"), pt = new RegExp($), ct = new RegExp("^" + it + "$"), ft = {
            ID: new RegExp("^#(" + it + ")"),
            CLASS: new RegExp("^\\.(" + it + ")"),
            TAG: new RegExp("^(" + it + "|[*])"),
            ATTR: new RegExp("^" + nt),
            PSEUDO: new RegExp("^" + $),
            CHILD: new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + rt + "*(even|odd|(([+-]|)(\\d*)n|)" + rt + "*(?:([+-]|)" + rt + "*(\\d+)|))" + rt + "*\\)|)","i"),
            bool: new RegExp("^(?:" + et + ")$","i"),
            needsContext: new RegExp("^" + rt + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + rt + "*((?:-\\d)?\\d*)" + rt + "*\\)|)(?=[^-]|$)","i")
        }, ut = /HTML$/i, dt = /^(?:input|select|textarea|button)$/i, mt = /^h\d$/i, gt = /^[^{]+\{\s*\[native \w/, yt = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/, vt = /[+~]/, bt = new RegExp("\\\\([\\da-f]{1,6}" + rt + "?|(" + rt + ")|.)","ig"), xt = function(t, e, r) {
            var i = "0x" + e - 65536;
            return i != i || r ? e : i < 0 ? String.fromCharCode(i + 65536) : String.fromCharCode(i >> 10 | 55296, 1023 & i | 56320)
        }, St = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g, Pt = function(t, e) {
            return e ? "\0" === t ? "�" : t.slice(0, -1) + "\\" + t.charCodeAt(t.length - 1).toString(16) + " " : "\\" + t
        }, Et = function() {
            D()
        }, Ct = d((function(t) {
            return !0 === t.disabled && "fieldset" === t.nodeName.toLowerCase()
        }
        ), {
            dir: "parentNode",
            next: "legend"
        });
        try {
            J.apply(U = Q.call(O.childNodes), O.childNodes),
            U[O.childNodes.length].nodeType
        } catch (b) {
            J = {
                apply: U.length ? function(t, e) {
                    K.apply(t, Q.call(e))
                }
                : function(t, e) {
                    for (var r = t.length, i = 0; t[r++] = e[i++]; )
                        ;
                    t.length = r - 1
                }
            }
        }
        for (b in x = e.support = {},
        E = e.isXML = function(t) {
            var e = t.namespaceURI
              , r = (t.ownerDocument || t).documentElement;
            return !ut.test(e || r && r.nodeName || "HTML")
        }
        ,
        D = e.setDocument = function(t) {
            var e, r, i = t ? t.ownerDocument || t : O;
            return i !== M && 9 === i.nodeType && i.documentElement && (F = (M = i).documentElement,
            I = !E(M),
            O !== M && (r = M.defaultView) && r.top !== r && (r.addEventListener ? r.addEventListener("unload", Et, !1) : r.attachEvent && r.attachEvent("onunload", Et)),
            x.attributes = n((function(t) {
                return t.className = "i",
                !t.getAttribute("className")
            }
            )),
            x.getElementsByTagName = n((function(t) {
                return t.appendChild(M.createComment("")),
                !t.getElementsByTagName("*").length
            }
            )),
            x.getElementsByClassName = gt.test(M.getElementsByClassName),
            x.getById = n((function(t) {
                return F.appendChild(t).id = N,
                !M.getElementsByName || !M.getElementsByName(N).length
            }
            )),
            x.getById ? (S.filter.ID = function(t) {
                var e = t.replace(bt, xt);
                return function(t) {
                    return t.getAttribute("id") === e
                }
            }
            ,
            S.find.ID = function(t, e) {
                if (void 0 !== e.getElementById && I) {
                    var r = e.getElementById(t);
                    return r ? [r] : []
                }
            }
            ) : (S.filter.ID = function(t) {
                var e = t.replace(bt, xt);
                return function(t) {
                    var r = void 0 !== t.getAttributeNode && t.getAttributeNode("id");
                    return r && r.value === e
                }
            }
            ,
            S.find.ID = function(t, e) {
                if (void 0 !== e.getElementById && I) {
                    var r, i, n, s = e.getElementById(t);
                    if (s) {
                        if ((r = s.getAttributeNode("id")) && r.value === t)
                            return [s];
                        for (n = e.getElementsByName(t),
                        i = 0; s = n[i++]; )
                            if ((r = s.getAttributeNode("id")) && r.value === t)
                                return [s]
                    }
                    return []
                }
            }
            ),
            S.find.TAG = x.getElementsByTagName ? function(t, e) {
                return void 0 !== e.getElementsByTagName ? e.getElementsByTagName(t) : x.qsa ? e.querySelectorAll(t) : void 0
            }
            : function(t, e) {
                var r, i = [], n = 0, s = e.getElementsByTagName(t);
                if ("*" === t) {
                    for (; r = s[n++]; )
                        1 === r.nodeType && i.push(r);
                    return i
                }
                return s
            }
            ,
            S.find.CLASS = x.getElementsByClassName && function(t, e) {
                if (void 0 !== e.getElementsByClassName && I)
                    return e.getElementsByClassName(t)
            }
            ,
            R = [],
            V = [],
            (x.qsa = gt.test(M.querySelectorAll)) && (n((function(t) {
                F.appendChild(t).innerHTML = "<a id='" + N + "'></a><select id='" + N + "-\r\\' msallowcapture=''><option selected=''></option></select>",
                t.querySelectorAll("[msallowcapture^='']").length && V.push("[*^$]=" + rt + "*(?:''|\"\")"),
                t.querySelectorAll("[selected]").length || V.push("\\[" + rt + "*(?:value|" + et + ")"),
                t.querySelectorAll("[id~=" + N + "-]").length || V.push("~="),
                t.querySelectorAll(":checked").length || V.push(":checked"),
                t.querySelectorAll("a#" + N + "+*").length || V.push(".#.+[+~]")
            }
            )),
            n((function(t) {
                t.innerHTML = "<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
                var e = M.createElement("input");
                e.setAttribute("type", "hidden"),
                t.appendChild(e).setAttribute("name", "D"),
                t.querySelectorAll("[name=d]").length && V.push("name" + rt + "*[*^$|!~]?="),
                2 !== t.querySelectorAll(":enabled").length && V.push(":enabled", ":disabled"),
                F.appendChild(t).disabled = !0,
                2 !== t.querySelectorAll(":disabled").length && V.push(":enabled", ":disabled"),
                t.querySelectorAll("*,:x"),
                V.push(",.*:")
            }
            ))),
            (x.matchesSelector = gt.test(B = F.matches || F.webkitMatchesSelector || F.mozMatchesSelector || F.oMatchesSelector || F.msMatchesSelector)) && n((function(t) {
                x.disconnectedMatch = B.call(t, "*"),
                B.call(t, "[s!='']:x"),
                R.push("!=", $)
            }
            )),
            V = V.length && new RegExp(V.join("|")),
            R = R.length && new RegExp(R.join("|")),
            e = gt.test(F.compareDocumentPosition),
            L = e || gt.test(F.contains) ? function(t, e) {
                var r = 9 === t.nodeType ? t.documentElement : t
                  , i = e && e.parentNode;
                return t === i || !(!i || 1 !== i.nodeType || !(r.contains ? r.contains(i) : t.compareDocumentPosition && 16 & t.compareDocumentPosition(i)))
            }
            : function(t, e) {
                if (e)
                    for (; e = e.parentNode; )
                        if (e === t)
                            return !0;
                return !1
            }
            ,
            X = e ? function(t, e) {
                if (t === e)
                    return _ = !0,
                    0;
                var r = !t.compareDocumentPosition - !e.compareDocumentPosition;
                return r || (1 & (r = (t.ownerDocument || t) === (e.ownerDocument || e) ? t.compareDocumentPosition(e) : 1) || !x.sortDetached && e.compareDocumentPosition(t) === r ? t === M || t.ownerDocument === O && L(O, t) ? -1 : e === M || e.ownerDocument === O && L(O, e) ? 1 : k ? tt(k, t) - tt(k, e) : 0 : 4 & r ? -1 : 1)
            }
            : function(t, e) {
                if (t === e)
                    return _ = !0,
                    0;
                var r, i = 0, n = t.parentNode, s = e.parentNode, o = [t], l = [e];
                if (!n || !s)
                    return t === M ? -1 : e === M ? 1 : n ? -1 : s ? 1 : k ? tt(k, t) - tt(k, e) : 0;
                if (n === s)
                    return a(t, e);
                for (r = t; r = r.parentNode; )
                    o.unshift(r);
                for (r = e; r = r.parentNode; )
                    l.unshift(r);
                for (; o[i] === l[i]; )
                    i++;
                return i ? a(o[i], l[i]) : o[i] === O ? -1 : l[i] === O ? 1 : 0
            }
            ),
            M
        }
        ,
        e.matches = function(t, r) {
            return e(t, null, null, r)
        }
        ,
        e.matchesSelector = function(t, r) {
            if ((t.ownerDocument || t) !== M && D(t),
            x.matchesSelector && I && !W[r + " "] && (!R || !R.test(r)) && (!V || !V.test(r)))
                try {
                    var i = B.call(t, r);
                    if (i || x.disconnectedMatch || t.document && 11 !== t.document.nodeType)
                        return i
                } catch (t) {
                    W(r, !0)
                }
            return 0 < e(r, M, null, [t]).length
        }
        ,
        e.contains = function(t, e) {
            return (t.ownerDocument || t) !== M && D(t),
            L(t, e)
        }
        ,
        e.attr = function(t, e) {
            (t.ownerDocument || t) !== M && D(t);
            var r = S.attrHandle[e.toLowerCase()]
              , i = r && Y.call(S.attrHandle, e.toLowerCase()) ? r(t, e, !I) : void 0;
            return void 0 !== i ? i : x.attributes || !I ? t.getAttribute(e) : (i = t.getAttributeNode(e)) && i.specified ? i.value : null
        }
        ,
        e.escape = function(t) {
            return (t + "").replace(St, Pt)
        }
        ,
        e.error = function(t) {
            throw new Error("Syntax error, unrecognized expression: " + t)
        }
        ,
        e.uniqueSort = function(t) {
            var e, r = [], i = 0, n = 0;
            if (_ = !x.detectDuplicates,
            k = !x.sortStable && t.slice(0),
            t.sort(X),
            _) {
                for (; e = t[n++]; )
                    e === t[n] && (i = r.push(n));
                for (; i--; )
                    t.splice(r[i], 1)
            }
            return k = null,
            t
        }
        ,
        P = e.getText = function(t) {
            var e, r = "", i = 0, n = t.nodeType;
            if (n) {
                if (1 === n || 9 === n || 11 === n) {
                    if ("string" == typeof t.textContent)
                        return t.textContent;
                    for (t = t.firstChild; t; t = t.nextSibling)
                        r += P(t)
                } else if (3 === n || 4 === n)
                    return t.nodeValue
            } else
                for (; e = t[i++]; )
                    r += P(e);
            return r
        }
        ,
        (S = e.selectors = {
            cacheLength: 50,
            createPseudo: i,
            match: ft,
            attrHandle: {},
            find: {},
            relative: {
                ">": {
                    dir: "parentNode",
                    first: !0
                },
                " ": {
                    dir: "parentNode"
                },
                "+": {
                    dir: "previousSibling",
                    first: !0
                },
                "~": {
                    dir: "previousSibling"
                }
            },
            preFilter: {
                ATTR: function(t) {
                    return t[1] = t[1].replace(bt, xt),
                    t[3] = (t[3] || t[4] || t[5] || "").replace(bt, xt),
                    "~=" === t[2] && (t[3] = " " + t[3] + " "),
                    t.slice(0, 4)
                },
                CHILD: function(t) {
                    return t[1] = t[1].toLowerCase(),
                    "nth" === t[1].slice(0, 3) ? (t[3] || e.error(t[0]),
                    t[4] = +(t[4] ? t[5] + (t[6] || 1) : 2 * ("even" === t[3] || "odd" === t[3])),
                    t[5] = +(t[7] + t[8] || "odd" === t[3])) : t[3] && e.error(t[0]),
                    t
                },
                PSEUDO: function(t) {
                    var e, r = !t[6] && t[2];
                    return ft.CHILD.test(t[0]) ? null : (t[3] ? t[2] = t[4] || t[5] || "" : r && pt.test(r) && (e = C(r, !0)) && (e = r.indexOf(")", r.length - e) - r.length) && (t[0] = t[0].slice(0, e),
                    t[2] = r.slice(0, e)),
                    t.slice(0, 3))
                }
            },
            filter: {
                TAG: function(t) {
                    var e = t.replace(bt, xt).toLowerCase();
                    return "*" === t ? function() {
                        return !0
                    }
                    : function(t) {
                        return t.nodeName && t.nodeName.toLowerCase() === e
                    }
                },
                CLASS: function(t) {
                    var e = H[t + " "];
                    return e || (e = new RegExp("(^|" + rt + ")" + t + "(" + rt + "|$)")) && H(t, (function(t) {
                        return e.test("string" == typeof t.className && t.className || void 0 !== t.getAttribute && t.getAttribute("class") || "")
                    }
                    ))
                },
                ATTR: function(t, r, i) {
                    return function(n) {
                        var s = e.attr(n, t);
                        return null == s ? "!=" === r : !r || (s += "",
                        "=" === r ? s === i : "!=" === r ? s !== i : "^=" === r ? i && 0 === s.indexOf(i) : "*=" === r ? i && -1 < s.indexOf(i) : "$=" === r ? i && s.slice(-i.length) === i : "~=" === r ? -1 < (" " + s.replace(st, " ") + " ").indexOf(i) : "|=" === r && (s === i || s.slice(0, i.length + 1) === i + "-"))
                    }
                },
                CHILD: function(t, e, r, i, n) {
                    var s = "nth" !== t.slice(0, 3)
                      , a = "last" !== t.slice(-4)
                      , o = "of-type" === e;
                    return 1 === i && 0 === n ? function(t) {
                        return !!t.parentNode
                    }
                    : function(e, r, l) {
                        var h, p, c, f, u, d, m = s !== a ? "nextSibling" : "previousSibling", g = e.parentNode, y = o && e.nodeName.toLowerCase(), v = !l && !o, b = !1;
                        if (g) {
                            if (s) {
                                for (; m; ) {
                                    for (f = e; f = f[m]; )
                                        if (o ? f.nodeName.toLowerCase() === y : 1 === f.nodeType)
                                            return !1;
                                    d = m = "only" === t && !d && "nextSibling"
                                }
                                return !0
                            }
                            if (d = [a ? g.firstChild : g.lastChild],
                            a && v) {
                                for (b = (u = (h = (p = (c = (f = g)[N] || (f[N] = {}))[f.uniqueID] || (c[f.uniqueID] = {}))[t] || [])[0] === z && h[1]) && h[2],
                                f = u && g.childNodes[u]; f = ++u && f && f[m] || (b = u = 0) || d.pop(); )
                                    if (1 === f.nodeType && ++b && f === e) {
                                        p[t] = [z, u, b];
                                        break
                                    }
                            } else if (v && (b = u = (h = (p = (c = (f = e)[N] || (f[N] = {}))[f.uniqueID] || (c[f.uniqueID] = {}))[t] || [])[0] === z && h[1]),
                            !1 === b)
                                for (; (f = ++u && f && f[m] || (b = u = 0) || d.pop()) && ((o ? f.nodeName.toLowerCase() !== y : 1 !== f.nodeType) || !++b || (v && ((p = (c = f[N] || (f[N] = {}))[f.uniqueID] || (c[f.uniqueID] = {}))[t] = [z, b]),
                                f !== e)); )
                                    ;
                            return (b -= n) === i || b % i == 0 && 0 <= b / i
                        }
                    }
                },
                PSEUDO: function(t, r) {
                    var n, s = S.pseudos[t] || S.setFilters[t.toLowerCase()] || e.error("unsupported pseudo: " + t);
                    return s[N] ? s(r) : 1 < s.length ? (n = [t, t, "", r],
                    S.setFilters.hasOwnProperty(t.toLowerCase()) ? i((function(t, e) {
                        for (var i, n = s(t, r), a = n.length; a--; )
                            t[i = tt(t, n[a])] = !(e[i] = n[a])
                    }
                    )) : function(t) {
                        return s(t, 0, n)
                    }
                    ) : s
                }
            },
            pseudos: {
                not: i((function(t) {
                    var e = []
                      , r = []
                      , n = T(t.replace(at, "$1"));
                    return n[N] ? i((function(t, e, r, i) {
                        for (var s, a = n(t, null, i, []), o = t.length; o--; )
                            (s = a[o]) && (t[o] = !(e[o] = s))
                    }
                    )) : function(t, i, s) {
                        return e[0] = t,
                        n(e, null, s, r),
                        e[0] = null,
                        !r.pop()
                    }
                }
                )),
                has: i((function(t) {
                    return function(r) {
                        return 0 < e(t, r).length
                    }
                }
                )),
                contains: i((function(t) {
                    return t = t.replace(bt, xt),
                    function(e) {
                        return -1 < (e.textContent || P(e)).indexOf(t)
                    }
                }
                )),
                lang: i((function(t) {
                    return ct.test(t || "") || e.error("unsupported lang: " + t),
                    t = t.replace(bt, xt).toLowerCase(),
                    function(e) {
                        var r;
                        do {
                            if (r = I ? e.lang : e.getAttribute("xml:lang") || e.getAttribute("lang"))
                                return (r = r.toLowerCase()) === t || 0 === r.indexOf(t + "-")
                        } while ((e = e.parentNode) && 1 === e.nodeType);
                        return !1
                    }
                }
                )),
                target: function(e) {
                    var r = t.location && t.location.hash;
                    return r && r.slice(1) === e.id
                },
                root: function(t) {
                    return t === F
                },
                focus: function(t) {
                    return t === M.activeElement && (!M.hasFocus || M.hasFocus()) && !!(t.type || t.href || ~t.tabIndex)
                },
                enabled: h(!1),
                disabled: h(!0),
                checked: function(t) {
                    var e = t.nodeName.toLowerCase();
                    return "input" === e && !!t.checked || "option" === e && !!t.selected
                },
                selected: function(t) {
                    return t.parentNode && t.parentNode.selectedIndex,
                    !0 === t.selected
                },
                empty: function(t) {
                    for (t = t.firstChild; t; t = t.nextSibling)
                        if (t.nodeType < 6)
                            return !1;
                    return !0
                },
                parent: function(t) {
                    return !S.pseudos.empty(t)
                },
                header: function(t) {
                    return mt.test(t.nodeName)
                },
                input: function(t) {
                    return dt.test(t.nodeName)
                },
                button: function(t) {
                    var e = t.nodeName.toLowerCase();
                    return "input" === e && "button" === t.type || "button" === e
                },
                text: function(t) {
                    var e;
                    return "input" === t.nodeName.toLowerCase() && "text" === t.type && (null == (e = t.getAttribute("type")) || "text" === e.toLowerCase())
                },
                first: p((function() {
                    return [0]
                }
                )),
                last: p((function(t, e) {
                    return [e - 1]
                }
                )),
                eq: p((function(t, e, r) {
                    return [r < 0 ? r + e : r]
                }
                )),
                even: p((function(t, e) {
                    for (var r = 0; r < e; r += 2)
                        t.push(r);
                    return t
                }
                )),
                odd: p((function(t, e) {
                    for (var r = 1; r < e; r += 2)
                        t.push(r);
                    return t
                }
                )),
                lt: p((function(t, e, r) {
                    for (var i = r < 0 ? r + e : e < r ? e : r; 0 <= --i; )
                        t.push(i);
                    return t
                }
                )),
                gt: p((function(t, e, r) {
                    for (var i = r < 0 ? r + e : r; ++i < e; )
                        t.push(i);
                    return t
                }
                ))
            }
        }).pseudos.nth = S.pseudos.eq,
        {
            radio: !0,
            checkbox: !0,
            file: !0,
            password: !0,
            image: !0
        })
            S.pseudos[b] = o(b);
        for (b in {
            submit: !0,
            reset: !0
        })
            S.pseudos[b] = l(b);
        return f.prototype = S.filters = S.pseudos,
        S.setFilters = new f,
        C = e.tokenize = function(t, r) {
            var i, n, s, a, o, l, h, p = j[t + " "];
            if (p)
                return r ? 0 : p.slice(0);
            for (o = t,
            l = [],
            h = S.preFilter; o; ) {
                for (a in i && !(n = ot.exec(o)) || (n && (o = o.slice(n[0].length) || o),
                l.push(s = [])),
                i = !1,
                (n = lt.exec(o)) && (i = n.shift(),
                s.push({
                    value: i,
                    type: n[0].replace(at, " ")
                }),
                o = o.slice(i.length)),
                S.filter)
                    !(n = ft[a].exec(o)) || h[a] && !(n = h[a](n)) || (i = n.shift(),
                    s.push({
                        value: i,
                        type: a,
                        matches: n
                    }),
                    o = o.slice(i.length));
                if (!i)
                    break
            }
            return r ? o.length : o ? e.error(t) : j(t, l).slice(0)
        }
        ,
        T = e.compile = function(t, r) {
            var n, s, a, o, l, h, p = [], c = [], f = q[t + " "];
            if (!f) {
                for (r || (r = C(t)),
                n = r.length; n--; )
                    (f = v(r[n]))[N] ? p.push(f) : c.push(f);
                (f = q(t, (s = c,
                o = 0 < (a = p).length,
                l = 0 < s.length,
                h = function(t, r, i, n, h) {
                    var p, c, f, u = 0, d = "0", m = t && [], y = [], v = A, b = t || l && S.find.TAG("*", h), x = z += null == v ? 1 : Math.random() || .1, P = b.length;
                    for (h && (A = r === M || r || h); d !== P && null != (p = b[d]); d++) {
                        if (l && p) {
                            for (c = 0,
                            r || p.ownerDocument === M || (D(p),
                            i = !I); f = s[c++]; )
                                if (f(p, r || M, i)) {
                                    n.push(p);
                                    break
                                }
                            h && (z = x)
                        }
                        o && ((p = !f && p) && u--,
                        t && m.push(p))
                    }
                    if (u += d,
                    o && d !== u) {
                        for (c = 0; f = a[c++]; )
                            f(m, y, r, i);
                        if (t) {
                            if (0 < u)
                                for (; d--; )
                                    m[d] || y[d] || (y[d] = Z.call(n));
                            y = g(y)
                        }
                        J.apply(n, y),
                        h && !t && 0 < y.length && 1 < u + a.length && e.uniqueSort(n)
                    }
                    return h && (z = x,
                    A = v),
                    m
                }
                ,
                o ? i(h) : h))).selector = t
            }
            return f
        }
        ,
        w = e.select = function(t, e, r, i) {
            var n, s, a, o, l, h = "function" == typeof t && t, p = !i && C(t = h.selector || t);
            if (r = r || [],
            1 === p.length) {
                if (2 < (s = p[0] = p[0].slice(0)).length && "ID" === (a = s[0]).type && 9 === e.nodeType && I && S.relative[s[1].type]) {
                    if (!(e = (S.find.ID(a.matches[0].replace(bt, xt), e) || [])[0]))
                        return r;
                    h && (e = e.parentNode),
                    t = t.slice(s.shift().value.length)
                }
                for (n = ft.needsContext.test(t) ? 0 : s.length; n-- && (a = s[n],
                !S.relative[o = a.type]); )
                    if ((l = S.find[o]) && (i = l(a.matches[0].replace(bt, xt), vt.test(s[0].type) && c(e.parentNode) || e))) {
                        if (s.splice(n, 1),
                        !(t = i.length && u(s)))
                            return J.apply(r, i),
                            r;
                        break
                    }
            }
            return (h || T(t, p))(i, e, !I, r, !e || vt.test(t) && c(e.parentNode) || e),
            r
        }
        ,
        x.sortStable = N.split("").sort(X).join("") === N,
        x.detectDuplicates = !!_,
        D(),
        x.sortDetached = n((function(t) {
            return 1 & t.compareDocumentPosition(M.createElement("fieldset"))
        }
        )),
        n((function(t) {
            return t.innerHTML = "<a href='#'></a>",
            "#" === t.firstChild.getAttribute("href")
        }
        )) || s("type|href|height|width", (function(t, e, r) {
            if (!r)
                return t.getAttribute(e, "type" === e.toLowerCase() ? 1 : 2)
        }
        )),
        x.attributes && n((function(t) {
            return t.innerHTML = "<input/>",
            t.firstChild.setAttribute("value", ""),
            "" === t.firstChild.getAttribute("value")
        }
        )) || s("value", (function(t, e, r) {
            if (!r && "input" === t.nodeName.toLowerCase())
                return t.defaultValue
        }
        )),
        n((function(t) {
            return null == t.getAttribute("disabled")
        }
        )) || s(et, (function(t, e, r) {
            var i;
            if (!r)
                return !0 === t[e] ? e.toLowerCase() : (i = t.getAttributeNode(e)) && i.specified ? i.value : null
        }
        )),
        e
    }(t);
    mt.find = yt,
    mt.expr = yt.selectors,
    mt.expr[":"] = mt.expr.pseudos,
    mt.uniqueSort = mt.unique = yt.uniqueSort,
    mt.text = yt.getText,
    mt.isXMLDoc = yt.isXML,
    mt.contains = yt.contains,
    mt.escapeSelector = yt.escape;
    var vt = function(t, e, r) {
        for (var i = [], n = void 0 !== r; (t = t[e]) && 9 !== t.nodeType; )
            if (1 === t.nodeType) {
                if (n && mt(t).is(r))
                    break;
                i.push(t)
            }
        return i
    }
      , bt = function(t, e) {
        for (var r = []; t; t = t.nextSibling)
            1 === t.nodeType && t !== e && r.push(t);
        return r
    }
      , xt = mt.expr.match.needsContext
      , St = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
    mt.filter = function(t, e, r) {
        var i = e[0];
        return r && (t = ":not(" + t + ")"),
        1 === e.length && 1 === i.nodeType ? mt.find.matchesSelector(i, t) ? [i] : [] : mt.find.matches(t, mt.grep(e, (function(t) {
            return 1 === t.nodeType
        }
        )))
    }
    ,
    mt.fn.extend({
        find: function(t) {
            var e, r, i = this.length, n = this;
            if ("string" != typeof t)
                return this.pushStack(mt(t).filter((function() {
                    for (e = 0; e < i; e++)
                        if (mt.contains(n[e], this))
                            return !0
                }
                )));
            for (r = this.pushStack([]),
            e = 0; e < i; e++)
                mt.find(t, n[e], r);
            return 1 < i ? mt.uniqueSort(r) : r
        },
        filter: function(t) {
            return this.pushStack(a(this, t || [], !1))
        },
        not: function(t) {
            return this.pushStack(a(this, t || [], !0))
        },
        is: function(t) {
            return !!a(this, "string" == typeof t && xt.test(t) ? mt(t) : t || [], !1).length
        }
    });
    var Pt, Et = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
    (mt.fn.init = function(t, e, r) {
        var i, n;
        if (!t)
            return this;
        if (r = r || Pt,
        "string" == typeof t) {
            if (!(i = "<" === t[0] && ">" === t[t.length - 1] && 3 <= t.length ? [null, t, null] : Et.exec(t)) || !i[1] && e)
                return !e || e.jquery ? (e || r).find(t) : this.constructor(e).find(t);
            if (i[1]) {
                if (e = e instanceof mt ? e[0] : e,
                mt.merge(this, mt.parseHTML(i[1], e && e.nodeType ? e.ownerDocument || e : Q, !0)),
                St.test(i[1]) && mt.isPlainObject(e))
                    for (i in e)
                        ct(this[i]) ? this[i](e[i]) : this.attr(i, e[i]);
                return this
            }
            return (n = Q.getElementById(i[2])) && (this[0] = n,
            this.length = 1),
            this
        }
        return t.nodeType ? (this[0] = t,
        this.length = 1,
        this) : ct(t) ? void 0 !== r.ready ? r.ready(t) : t(mt) : mt.makeArray(t, this)
    }
    ).prototype = mt.fn,
    Pt = mt(Q);
    var Ct = /^(?:parents|prev(?:Until|All))/
      , Tt = {
        children: !0,
        contents: !0,
        next: !0,
        prev: !0
    };
    mt.fn.extend({
        has: function(t) {
            var e = mt(t, this)
              , r = e.length;
            return this.filter((function() {
                for (var t = 0; t < r; t++)
                    if (mt.contains(this, e[t]))
                        return !0
            }
            ))
        },
        closest: function(t, e) {
            var r, i = 0, n = this.length, s = [], a = "string" != typeof t && mt(t);
            if (!xt.test(t))
                for (; i < n; i++)
                    for (r = this[i]; r && r !== e; r = r.parentNode)
                        if (r.nodeType < 11 && (a ? -1 < a.index(r) : 1 === r.nodeType && mt.find.matchesSelector(r, t))) {
                            s.push(r);
                            break
                        }
            return this.pushStack(1 < s.length ? mt.uniqueSort(s) : s)
        },
        index: function(t) {
            return t ? "string" == typeof t ? nt.call(mt(t), this[0]) : nt.call(this, t.jquery ? t[0] : t) : this[0] && this[0].parentNode ? this.first().prevAll().length : -1
        },
        add: function(t, e) {
            return this.pushStack(mt.uniqueSort(mt.merge(this.get(), mt(t, e))))
        },
        addBack: function(t) {
            return this.add(null == t ? this.prevObject : this.prevObject.filter(t))
        }
    }),
    mt.each({
        parent: function(t) {
            var e = t.parentNode;
            return e && 11 !== e.nodeType ? e : null
        },
        parents: function(t) {
            return vt(t, "parentNode")
        },
        parentsUntil: function(t, e, r) {
            return vt(t, "parentNode", r)
        },
        next: function(t) {
            return o(t, "nextSibling")
        },
        prev: function(t) {
            return o(t, "previousSibling")
        },
        nextAll: function(t) {
            return vt(t, "nextSibling")
        },
        prevAll: function(t) {
            return vt(t, "previousSibling")
        },
        nextUntil: function(t, e, r) {
            return vt(t, "nextSibling", r)
        },
        prevUntil: function(t, e, r) {
            return vt(t, "previousSibling", r)
        },
        siblings: function(t) {
            return bt((t.parentNode || {}).firstChild, t)
        },
        children: function(t) {
            return bt(t.firstChild)
        },
        contents: function(t) {
            return void 0 !== t.contentDocument ? t.contentDocument : (s(t, "template") && (t = t.content || t),
            mt.merge([], t.childNodes))
        }
    }, (function(t, e) {
        mt.fn[t] = function(r, i) {
            var n = mt.map(this, e, r);
            return "Until" !== t.slice(-5) && (i = r),
            i && "string" == typeof i && (n = mt.filter(i, n)),
            1 < this.length && (Tt[t] || mt.uniqueSort(n),
            Ct.test(t) && n.reverse()),
            this.pushStack(n)
        }
    }
    ));
    var wt = /[^\x20\t\r\n\f]+/g;
    mt.Callbacks = function(t) {
        var e, r;
        t = "string" == typeof t ? (e = t,
        r = {},
        mt.each(e.match(wt) || [], (function(t, e) {
            r[e] = !0
        }
        )),
        r) : mt.extend({}, t);
        var n, s, a, o, l = [], h = [], p = -1, c = function() {
            for (o = o || t.once,
            a = n = !0; h.length; p = -1)
                for (s = h.shift(); ++p < l.length; )
                    !1 === l[p].apply(s[0], s[1]) && t.stopOnFalse && (p = l.length,
                    s = !1);
            t.memory || (s = !1),
            n = !1,
            o && (l = s ? [] : "")
        }, f = {
            add: function() {
                return l && (s && !n && (p = l.length - 1,
                h.push(s)),
                function e(r) {
                    mt.each(r, (function(r, n) {
                        ct(n) ? t.unique && f.has(n) || l.push(n) : n && n.length && "string" !== i(n) && e(n)
                    }
                    ))
                }(arguments),
                s && !n && c()),
                this
            },
            remove: function() {
                return mt.each(arguments, (function(t, e) {
                    for (var r; -1 < (r = mt.inArray(e, l, r)); )
                        l.splice(r, 1),
                        r <= p && p--
                }
                )),
                this
            },
            has: function(t) {
                return t ? -1 < mt.inArray(t, l) : 0 < l.length
            },
            empty: function() {
                return l && (l = []),
                this
            },
            disable: function() {
                return o = h = [],
                l = s = "",
                this
            },
            disabled: function() {
                return !l
            },
            lock: function() {
                return o = h = [],
                s || n || (l = s = ""),
                this
            },
            locked: function() {
                return !!o
            },
            fireWith: function(t, e) {
                return o || (e = [t, (e = e || []).slice ? e.slice() : e],
                h.push(e),
                n || c()),
                this
            },
            fire: function() {
                return f.fireWith(this, arguments),
                this
            },
            fired: function() {
                return !!a
            }
        };
        return f
    }
    ,
    mt.extend({
        Deferred: function(e) {
            var r = [["notify", "progress", mt.Callbacks("memory"), mt.Callbacks("memory"), 2], ["resolve", "done", mt.Callbacks("once memory"), mt.Callbacks("once memory"), 0, "resolved"], ["reject", "fail", mt.Callbacks("once memory"), mt.Callbacks("once memory"), 1, "rejected"]]
              , i = "pending"
              , n = {
                state: function() {
                    return i
                },
                always: function() {
                    return s.done(arguments).fail(arguments),
                    this
                },
                catch: function(t) {
                    return n.then(null, t)
                },
                pipe: function() {
                    var t = arguments;
                    return mt.Deferred((function(e) {
                        mt.each(r, (function(r, i) {
                            var n = ct(t[i[4]]) && t[i[4]];
                            s[i[1]]((function() {
                                var t = n && n.apply(this, arguments);
                                t && ct(t.promise) ? t.promise().progress(e.notify).done(e.resolve).fail(e.reject) : e[i[0] + "With"](this, n ? [t] : arguments)
                            }
                            ))
                        }
                        )),
                        t = null
                    }
                    )).promise()
                },
                then: function(e, i, n) {
                    function s(e, r, i, n) {
                        return function() {
                            var o = this
                              , p = arguments
                              , c = function() {
                                var t, c;
                                if (!(e < a)) {
                                    if ((t = i.apply(o, p)) === r.promise())
                                        throw new TypeError("Thenable self-resolution");
                                    c = t && ("object" == typeof t || "function" == typeof t) && t.then,
                                    ct(c) ? n ? c.call(t, s(a, r, l, n), s(a, r, h, n)) : (a++,
                                    c.call(t, s(a, r, l, n), s(a, r, h, n), s(a, r, l, r.notifyWith))) : (i !== l && (o = void 0,
                                    p = [t]),
                                    (n || r.resolveWith)(o, p))
                                }
                            }
                              , f = n ? c : function() {
                                try {
                                    c()
                                } catch (t) {
                                    mt.Deferred.exceptionHook && mt.Deferred.exceptionHook(t, f.stackTrace),
                                    a <= e + 1 && (i !== h && (o = void 0,
                                    p = [t]),
                                    r.rejectWith(o, p))
                                }
                            }
                            ;
                            e ? f() : (mt.Deferred.getStackHook && (f.stackTrace = mt.Deferred.getStackHook()),
                            t.setTimeout(f))
                        }
                    }
                    var a = 0;
                    return mt.Deferred((function(t) {
                        r[0][3].add(s(0, t, ct(n) ? n : l, t.notifyWith)),
                        r[1][3].add(s(0, t, ct(e) ? e : l)),
                        r[2][3].add(s(0, t, ct(i) ? i : h))
                    }
                    )).promise()
                },
                promise: function(t) {
                    return null != t ? mt.extend(t, n) : n
                }
            }
              , s = {};
            return mt.each(r, (function(t, e) {
                var a = e[2]
                  , o = e[5];
                n[e[1]] = a.add,
                o && a.add((function() {
                    i = o
                }
                ), r[3 - t][2].disable, r[3 - t][3].disable, r[0][2].lock, r[0][3].lock),
                a.add(e[3].fire),
                s[e[0]] = function() {
                    return s[e[0] + "With"](this === s ? void 0 : this, arguments),
                    this
                }
                ,
                s[e[0] + "With"] = a.fireWith
            }
            )),
            n.promise(s),
            e && e.call(s, s),
            s
        },
        when: function(t) {
            var e = arguments.length
              , r = e
              , i = Array(r)
              , n = et.call(arguments)
              , s = mt.Deferred()
              , a = function(t) {
                return function(r) {
                    i[t] = this,
                    n[t] = 1 < arguments.length ? et.call(arguments) : r,
                    --e || s.resolveWith(i, n)
                }
            };
            if (e <= 1 && (p(t, s.done(a(r)).resolve, s.reject, !e),
            "pending" === s.state() || ct(n[r] && n[r].then)))
                return s.then();
            for (; r--; )
                p(n[r], a(r), s.reject);
            return s.promise()
        }
    });
    var $ = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
    mt.Deferred.exceptionHook = function(e, r) {
        t.console && t.console.warn && e && $.test(e.name) && t.console.warn("jQuery.Deferred exception: " + e.message, e.stack, r)
    }
    ,
    mt.readyException = function(e) {
        t.setTimeout((function() {
            throw e
        }
        ))
    }
    ;
    var At = mt.Deferred();
    mt.fn.ready = function(t) {
        return At.then(t).catch((function(t) {
            mt.readyException(t)
        }
        )),
        this
    }
    ,
    mt.extend({
        isReady: !1,
        readyWait: 1,
        ready: function(t) {
            (!0 === t ? --mt.readyWait : mt.isReady) || (mt.isReady = !0) !== t && 0 < --mt.readyWait || At.resolveWith(Q, [mt])
        }
    }),
    mt.ready.then = At.then,
    "complete" === Q.readyState || "loading" !== Q.readyState && !Q.documentElement.doScroll ? t.setTimeout(mt.ready) : (Q.addEventListener("DOMContentLoaded", c),
    t.addEventListener("load", c));
    var kt = function(t, e, r, n, s, a, o) {
        var l = 0
          , h = t.length
          , p = null == r;
        if ("object" === i(r))
            for (l in s = !0,
            r)
                kt(t, e, l, r[l], !0, a, o);
        else if (void 0 !== n && (s = !0,
        ct(n) || (o = !0),
        p && (o ? (e.call(t, n),
        e = null) : (p = e,
        e = function(t, e, r) {
            return p.call(mt(t), r)
        }
        )),
        e))
            for (; l < h; l++)
                e(t[l], r, o ? n : n.call(t[l], l, e(t[l], r)));
        return s ? t : p ? e.call(t) : h ? e(t[0], r) : a
    }
      , _t = /^-ms-/
      , Dt = /-([a-z])/g
      , Mt = function(t) {
        return 1 === t.nodeType || 9 === t.nodeType || !+t.nodeType
    };
    d.uid = 1,
    d.prototype = {
        cache: function(t) {
            var e = t[this.expando];
            return e || (e = {},
            Mt(t) && (t.nodeType ? t[this.expando] = e : Object.defineProperty(t, this.expando, {
                value: e,
                configurable: !0
            }))),
            e
        },
        set: function(t, e, r) {
            var i, n = this.cache(t);
            if ("string" == typeof e)
                n[u(e)] = r;
            else
                for (i in e)
                    n[u(i)] = e[i];
            return n
        },
        get: function(t, e) {
            return void 0 === e ? this.cache(t) : t[this.expando] && t[this.expando][u(e)]
        },
        access: function(t, e, r) {
            return void 0 === e || e && "string" == typeof e && void 0 === r ? this.get(t, e) : (this.set(t, e, r),
            void 0 !== r ? r : e)
        },
        remove: function(t, e) {
            var r, i = t[this.expando];
            if (void 0 !== i) {
                if (void 0 !== e) {
                    r = (e = Array.isArray(e) ? e.map(u) : (e = u(e))in i ? [e] : e.match(wt) || []).length;
                    for (; r--; )
                        delete i[e[r]]
                }
                (void 0 === e || mt.isEmptyObject(i)) && (t.nodeType ? t[this.expando] = void 0 : delete t[this.expando])
            }
        },
        hasData: function(t) {
            var e = t[this.expando];
            return void 0 !== e && !mt.isEmptyObject(e)
        }
    };
    var Ft = new d
      , It = new d
      , Vt = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/
      , Rt = /[A-Z]/g;
    mt.extend({
        hasData: function(t) {
            return It.hasData(t) || Ft.hasData(t)
        },
        data: function(t, e, r) {
            return It.access(t, e, r)
        },
        removeData: function(t, e) {
            It.remove(t, e)
        },
        _data: function(t, e, r) {
            return Ft.access(t, e, r)
        },
        _removeData: function(t, e) {
            Ft.remove(t, e)
        }
    }),
    mt.fn.extend({
        data: function(t, e) {
            var r, i, n, s = this[0], a = s && s.attributes;
            if (void 0 === t) {
                if (this.length && (n = It.get(s),
                1 === s.nodeType && !Ft.get(s, "hasDataAttrs"))) {
                    for (r = a.length; r--; )
                        a[r] && 0 === (i = a[r].name).indexOf("data-") && (i = u(i.slice(5)),
                        m(s, i, n[i]));
                    Ft.set(s, "hasDataAttrs", !0)
                }
                return n
            }
            return "object" == typeof t ? this.each((function() {
                It.set(this, t)
            }
            )) : kt(this, (function(e) {
                var r;
                if (s && void 0 === e)
                    return void 0 !== (r = It.get(s, t)) || void 0 !== (r = m(s, t)) ? r : void 0;
                this.each((function() {
                    It.set(this, t, e)
                }
                ))
            }
            ), null, e, 1 < arguments.length, null, !0)
        },
        removeData: function(t) {
            return this.each((function() {
                It.remove(this, t)
            }
            ))
        }
    }),
    mt.extend({
        queue: function(t, e, r) {
            var i;
            if (t)
                return e = (e || "fx") + "queue",
                i = Ft.get(t, e),
                r && (!i || Array.isArray(r) ? i = Ft.access(t, e, mt.makeArray(r)) : i.push(r)),
                i || []
        },
        dequeue: function(t, e) {
            e = e || "fx";
            var r = mt.queue(t, e)
              , i = r.length
              , n = r.shift()
              , s = mt._queueHooks(t, e);
            "inprogress" === n && (n = r.shift(),
            i--),
            n && ("fx" === e && r.unshift("inprogress"),
            delete s.stop,
            n.call(t, (function() {
                mt.dequeue(t, e)
            }
            ), s)),
            !i && s && s.empty.fire()
        },
        _queueHooks: function(t, e) {
            var r = e + "queueHooks";
            return Ft.get(t, r) || Ft.access(t, r, {
                empty: mt.Callbacks("once memory").add((function() {
                    Ft.remove(t, [e + "queue", r])
                }
                ))
            })
        }
    }),
    mt.fn.extend({
        queue: function(t, e) {
            var r = 2;
            return "string" != typeof t && (e = t,
            t = "fx",
            r--),
            arguments.length < r ? mt.queue(this[0], t) : void 0 === e ? this : this.each((function() {
                var r = mt.queue(this, t, e);
                mt._queueHooks(this, t),
                "fx" === t && "inprogress" !== r[0] && mt.dequeue(this, t)
            }
            ))
        },
        dequeue: function(t) {
            return this.each((function() {
                mt.dequeue(this, t)
            }
            ))
        },
        clearQueue: function(t) {
            return this.queue(t || "fx", [])
        },
        promise: function(t, e) {
            var r, i = 1, n = mt.Deferred(), s = this, a = this.length, o = function() {
                --i || n.resolveWith(s, [s])
            };
            for ("string" != typeof t && (e = t,
            t = void 0),
            t = t || "fx"; a--; )
                (r = Ft.get(s[a], t + "queueHooks")) && r.empty && (i++,
                r.empty.add(o));
            return o(),
            n.promise(e)
        }
    });
    var Bt = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source
      , Lt = new RegExp("^(?:([+-])=|)(" + Bt + ")([a-z%]*)$","i")
      , Nt = ["Top", "Right", "Bottom", "Left"]
      , Ot = Q.documentElement
      , zt = function(t) {
        return mt.contains(t.ownerDocument, t)
    }
      , Gt = {
        composed: !0
    };
    Ot.getRootNode && (zt = function(t) {
        return mt.contains(t.ownerDocument, t) || t.getRootNode(Gt) === t.ownerDocument
    }
    );
    var Ht = function(t, e) {
        return "none" === (t = e || t).style.display || "" === t.style.display && zt(t) && "none" === mt.css(t, "display")
    }
      , jt = function(t, e, r, i) {
        var n, s, a = {};
        for (s in e)
            a[s] = t.style[s],
            t.style[s] = e[s];
        for (s in n = r.apply(t, i || []),
        e)
            t.style[s] = a[s];
        return n
    }
      , qt = {};
    mt.fn.extend({
        show: function() {
            return y(this, !0)
        },
        hide: function() {
            return y(this)
        },
        toggle: function(t) {
            return "boolean" == typeof t ? t ? this.show() : this.hide() : this.each((function() {
                Ht(this) ? mt(this).show() : mt(this).hide()
            }
            ))
        }
    });
    var Wt = /^(?:checkbox|radio)$/i
      , $t = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i
      , Xt = /^$|^module$|\/(?:java|ecma)script/i
      , Yt = {
        option: [1, "<select multiple='multiple'>", "</select>"],
        thead: [1, "<table>", "</table>"],
        col: [2, "<table><colgroup>", "</colgroup></table>"],
        tr: [2, "<table><tbody>", "</tbody></table>"],
        td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
        _default: [0, "", ""]
    };
    Yt.optgroup = Yt.option,
    Yt.tbody = Yt.tfoot = Yt.colgroup = Yt.caption = Yt.thead,
    Yt.th = Yt.td;
    var Ut, Zt, Kt = /<|&#?\w+;/;
    Ut = Q.createDocumentFragment().appendChild(Q.createElement("div")),
    (Zt = Q.createElement("input")).setAttribute("type", "radio"),
    Zt.setAttribute("checked", "checked"),
    Zt.setAttribute("name", "t"),
    Ut.appendChild(Zt),
    pt.checkClone = Ut.cloneNode(!0).cloneNode(!0).lastChild.checked,
    Ut.innerHTML = "<textarea>x</textarea>",
    pt.noCloneChecked = !!Ut.cloneNode(!0).lastChild.defaultValue;
    var Jt = /^key/
      , Qt = /^(?:mouse|pointer|contextmenu|drag|drop)|click/
      , te = /^([^.]*)(?:\.(.+)|)/;
    mt.event = {
        global: {},
        add: function(t, e, r, i, n) {
            var s, a, o, l, h, p, c, f, u, d, m, g = Ft.get(t);
            if (g)
                for (r.handler && (r = (s = r).handler,
                n = s.selector),
                n && mt.find.matchesSelector(Ot, n),
                r.guid || (r.guid = mt.guid++),
                (l = g.events) || (l = g.events = {}),
                (a = g.handle) || (a = g.handle = function(e) {
                    return void 0 !== mt && mt.event.triggered !== e.type ? mt.event.dispatch.apply(t, arguments) : void 0
                }
                ),
                h = (e = (e || "").match(wt) || [""]).length; h--; )
                    u = m = (o = te.exec(e[h]) || [])[1],
                    d = (o[2] || "").split(".").sort(),
                    u && (c = mt.event.special[u] || {},
                    u = (n ? c.delegateType : c.bindType) || u,
                    c = mt.event.special[u] || {},
                    p = mt.extend({
                        type: u,
                        origType: m,
                        data: i,
                        handler: r,
                        guid: r.guid,
                        selector: n,
                        needsContext: n && mt.expr.match.needsContext.test(n),
                        namespace: d.join(".")
                    }, s),
                    (f = l[u]) || ((f = l[u] = []).delegateCount = 0,
                    c.setup && !1 !== c.setup.call(t, i, d, a) || t.addEventListener && t.addEventListener(u, a)),
                    c.add && (c.add.call(t, p),
                    p.handler.guid || (p.handler.guid = r.guid)),
                    n ? f.splice(f.delegateCount++, 0, p) : f.push(p),
                    mt.event.global[u] = !0)
        },
        remove: function(t, e, r, i, n) {
            var s, a, o, l, h, p, c, f, u, d, m, g = Ft.hasData(t) && Ft.get(t);
            if (g && (l = g.events)) {
                for (h = (e = (e || "").match(wt) || [""]).length; h--; )
                    if (u = m = (o = te.exec(e[h]) || [])[1],
                    d = (o[2] || "").split(".").sort(),
                    u) {
                        for (c = mt.event.special[u] || {},
                        f = l[u = (i ? c.delegateType : c.bindType) || u] || [],
                        o = o[2] && new RegExp("(^|\\.)" + d.join("\\.(?:.*\\.|)") + "(\\.|$)"),
                        a = s = f.length; s--; )
                            p = f[s],
                            !n && m !== p.origType || r && r.guid !== p.guid || o && !o.test(p.namespace) || i && i !== p.selector && ("**" !== i || !p.selector) || (f.splice(s, 1),
                            p.selector && f.delegateCount--,
                            c.remove && c.remove.call(t, p));
                        a && !f.length && (c.teardown && !1 !== c.teardown.call(t, d, g.handle) || mt.removeEvent(t, u, g.handle),
                        delete l[u])
                    } else
                        for (u in l)
                            mt.event.remove(t, u + e[h], r, i, !0);
                mt.isEmptyObject(l) && Ft.remove(t, "handle events")
            }
        },
        dispatch: function(t) {
            var e, r, i, n, s, a, o = mt.event.fix(t), l = new Array(arguments.length), h = (Ft.get(this, "events") || {})[o.type] || [], p = mt.event.special[o.type] || {};
            for (l[0] = o,
            e = 1; e < arguments.length; e++)
                l[e] = arguments[e];
            if (o.delegateTarget = this,
            !p.preDispatch || !1 !== p.preDispatch.call(this, o)) {
                for (a = mt.event.handlers.call(this, o, h),
                e = 0; (n = a[e++]) && !o.isPropagationStopped(); )
                    for (o.currentTarget = n.elem,
                    r = 0; (s = n.handlers[r++]) && !o.isImmediatePropagationStopped(); )
                        o.rnamespace && !1 !== s.namespace && !o.rnamespace.test(s.namespace) || (o.handleObj = s,
                        o.data = s.data,
                        void 0 !== (i = ((mt.event.special[s.origType] || {}).handle || s.handler).apply(n.elem, l)) && !1 === (o.result = i) && (o.preventDefault(),
                        o.stopPropagation()));
                return p.postDispatch && p.postDispatch.call(this, o),
                o.result
            }
        },
        handlers: function(t, e) {
            var r, i, n, s, a, o = [], l = e.delegateCount, h = t.target;
            if (l && h.nodeType && !("click" === t.type && 1 <= t.button))
                for (; h !== this; h = h.parentNode || this)
                    if (1 === h.nodeType && ("click" !== t.type || !0 !== h.disabled)) {
                        for (s = [],
                        a = {},
                        r = 0; r < l; r++)
                            void 0 === a[n = (i = e[r]).selector + " "] && (a[n] = i.needsContext ? -1 < mt(n, this).index(h) : mt.find(n, this, null, [h]).length),
                            a[n] && s.push(i);
                        s.length && o.push({
                            elem: h,
                            handlers: s
                        })
                    }
            return h = this,
            l < e.length && o.push({
                elem: h,
                handlers: e.slice(l)
            }),
            o
        },
        addProp: function(t, e) {
            Object.defineProperty(mt.Event.prototype, t, {
                enumerable: !0,
                configurable: !0,
                get: ct(e) ? function() {
                    if (this.originalEvent)
                        return e(this.originalEvent)
                }
                : function() {
                    if (this.originalEvent)
                        return this.originalEvent[t]
                }
                ,
                set: function(e) {
                    Object.defineProperty(this, t, {
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                        value: e
                    })
                }
            })
        },
        fix: function(t) {
            return t[mt.expando] ? t : new mt.Event(t)
        },
        special: {
            load: {
                noBubble: !0
            },
            click: {
                setup: function(t) {
                    var e = this || t;
                    return Wt.test(e.type) && e.click && s(e, "input") && T(e, "click", S),
                    !1
                },
                trigger: function(t) {
                    var e = this || t;
                    return Wt.test(e.type) && e.click && s(e, "input") && T(e, "click"),
                    !0
                },
                _default: function(t) {
                    var e = t.target;
                    return Wt.test(e.type) && e.click && s(e, "input") && Ft.get(e, "click") || s(e, "a")
                }
            },
            beforeunload: {
                postDispatch: function(t) {
                    void 0 !== t.result && t.originalEvent && (t.originalEvent.returnValue = t.result)
                }
            }
        }
    },
    mt.removeEvent = function(t, e, r) {
        t.removeEventListener && t.removeEventListener(e, r)
    }
    ,
    mt.Event = function(t, e) {
        if (!(this instanceof mt.Event))
            return new mt.Event(t,e);
        t && t.type ? (this.originalEvent = t,
        this.type = t.type,
        this.isDefaultPrevented = t.defaultPrevented || void 0 === t.defaultPrevented && !1 === t.returnValue ? S : P,
        this.target = t.target && 3 === t.target.nodeType ? t.target.parentNode : t.target,
        this.currentTarget = t.currentTarget,
        this.relatedTarget = t.relatedTarget) : this.type = t,
        e && mt.extend(this, e),
        this.timeStamp = t && t.timeStamp || Date.now(),
        this[mt.expando] = !0
    }
    ,
    mt.Event.prototype = {
        constructor: mt.Event,
        isDefaultPrevented: P,
        isPropagationStopped: P,
        isImmediatePropagationStopped: P,
        isSimulated: !1,
        preventDefault: function() {
            var t = this.originalEvent;
            this.isDefaultPrevented = S,
            t && !this.isSimulated && t.preventDefault()
        },
        stopPropagation: function() {
            var t = this.originalEvent;
            this.isPropagationStopped = S,
            t && !this.isSimulated && t.stopPropagation()
        },
        stopImmediatePropagation: function() {
            var t = this.originalEvent;
            this.isImmediatePropagationStopped = S,
            t && !this.isSimulated && t.stopImmediatePropagation(),
            this.stopPropagation()
        }
    },
    mt.each({
        altKey: !0,
        bubbles: !0,
        cancelable: !0,
        changedTouches: !0,
        ctrlKey: !0,
        detail: !0,
        eventPhase: !0,
        metaKey: !0,
        pageX: !0,
        pageY: !0,
        shiftKey: !0,
        view: !0,
        char: !0,
        code: !0,
        charCode: !0,
        key: !0,
        keyCode: !0,
        button: !0,
        buttons: !0,
        clientX: !0,
        clientY: !0,
        offsetX: !0,
        offsetY: !0,
        pointerId: !0,
        pointerType: !0,
        screenX: !0,
        screenY: !0,
        targetTouches: !0,
        toElement: !0,
        touches: !0,
        which: function(t) {
            var e = t.button;
            return null == t.which && Jt.test(t.type) ? null != t.charCode ? t.charCode : t.keyCode : !t.which && void 0 !== e && Qt.test(t.type) ? 1 & e ? 1 : 2 & e ? 3 : 4 & e ? 2 : 0 : t.which
        }
    }, mt.event.addProp),
    mt.each({
        focus: "focusin",
        blur: "focusout"
    }, (function(t, e) {
        mt.event.special[t] = {
            setup: function() {
                return T(this, t, E),
                !1
            },
            trigger: function() {
                return T(this, t),
                !0
            },
            delegateType: e
        }
    }
    )),
    mt.each({
        mouseenter: "mouseover",
        mouseleave: "mouseout",
        pointerenter: "pointerover",
        pointerleave: "pointerout"
    }, (function(t, e) {
        mt.event.special[t] = {
            delegateType: e,
            bindType: e,
            handle: function(t) {
                var r, i = t.relatedTarget, n = t.handleObj;
                return i && (i === this || mt.contains(this, i)) || (t.type = n.origType,
                r = n.handler.apply(this, arguments),
                t.type = e),
                r
            }
        }
    }
    )),
    mt.fn.extend({
        on: function(t, e, r, i) {
            return C(this, t, e, r, i)
        },
        one: function(t, e, r, i) {
            return C(this, t, e, r, i, 1)
        },
        off: function(t, e, r) {
            var i, n;
            if (t && t.preventDefault && t.handleObj)
                return i = t.handleObj,
                mt(t.delegateTarget).off(i.namespace ? i.origType + "." + i.namespace : i.origType, i.selector, i.handler),
                this;
            if ("object" == typeof t) {
                for (n in t)
                    this.off(n, e, t[n]);
                return this
            }
            return !1 !== e && "function" != typeof e || (r = e,
            e = void 0),
            !1 === r && (r = P),
            this.each((function() {
                mt.event.remove(this, t, r, e)
            }
            ))
        }
    });
    var ee = /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi
      , re = /<script|<style|<link/i
      , ie = /checked\s*(?:[^=]|=\s*.checked.)/i
      , ne = /^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
    mt.extend({
        htmlPrefilter: function(t) {
            return t.replace(ee, "<$1></$2>")
        },
        clone: function(t, e, r) {
            var i, n, s, a, o, l, h, p = t.cloneNode(!0), c = zt(t);
            if (!(pt.noCloneChecked || 1 !== t.nodeType && 11 !== t.nodeType || mt.isXMLDoc(t)))
                for (a = v(p),
                i = 0,
                n = (s = v(t)).length; i < n; i++)
                    o = s[i],
                    "input" === (h = (l = a[i]).nodeName.toLowerCase()) && Wt.test(o.type) ? l.checked = o.checked : "input" !== h && "textarea" !== h || (l.defaultValue = o.defaultValue);
            if (e)
                if (r)
                    for (s = s || v(t),
                    a = a || v(p),
                    i = 0,
                    n = s.length; i < n; i++)
                        _(s[i], a[i]);
                else
                    _(t, p);
            return 0 < (a = v(p, "script")).length && b(a, !c && v(t, "script")),
            p
        },
        cleanData: function(t) {
            for (var e, r, i, n = mt.event.special, s = 0; void 0 !== (r = t[s]); s++)
                if (Mt(r)) {
                    if (e = r[Ft.expando]) {
                        if (e.events)
                            for (i in e.events)
                                n[i] ? mt.event.remove(r, i) : mt.removeEvent(r, i, e.handle);
                        r[Ft.expando] = void 0
                    }
                    r[It.expando] && (r[It.expando] = void 0)
                }
        }
    }),
    mt.fn.extend({
        detach: function(t) {
            return M(this, t, !0)
        },
        remove: function(t) {
            return M(this, t)
        },
        text: function(t) {
            return kt(this, (function(t) {
                return void 0 === t ? mt.text(this) : this.empty().each((function() {
                    1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || (this.textContent = t)
                }
                ))
            }
            ), null, t, arguments.length)
        },
        append: function() {
            return D(this, arguments, (function(t) {
                1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || w(this, t).appendChild(t)
            }
            ))
        },
        prepend: function() {
            return D(this, arguments, (function(t) {
                if (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) {
                    var e = w(this, t);
                    e.insertBefore(t, e.firstChild)
                }
            }
            ))
        },
        before: function() {
            return D(this, arguments, (function(t) {
                this.parentNode && this.parentNode.insertBefore(t, this)
            }
            ))
        },
        after: function() {
            return D(this, arguments, (function(t) {
                this.parentNode && this.parentNode.insertBefore(t, this.nextSibling)
            }
            ))
        },
        empty: function() {
            for (var t, e = 0; null != (t = this[e]); e++)
                1 === t.nodeType && (mt.cleanData(v(t, !1)),
                t.textContent = "");
            return this
        },
        clone: function(t, e) {
            return t = null != t && t,
            e = null == e ? t : e,
            this.map((function() {
                return mt.clone(this, t, e)
            }
            ))
        },
        html: function(t) {
            return kt(this, (function(t) {
                var e = this[0] || {}
                  , r = 0
                  , i = this.length;
                if (void 0 === t && 1 === e.nodeType)
                    return e.innerHTML;
                if ("string" == typeof t && !re.test(t) && !Yt[($t.exec(t) || ["", ""])[1].toLowerCase()]) {
                    t = mt.htmlPrefilter(t);
                    try {
                        for (; r < i; r++)
                            1 === (e = this[r] || {}).nodeType && (mt.cleanData(v(e, !1)),
                            e.innerHTML = t);
                        e = 0
                    } catch (t) {}
                }
                e && this.empty().append(t)
            }
            ), null, t, arguments.length)
        },
        replaceWith: function() {
            var t = [];
            return D(this, arguments, (function(e) {
                var r = this.parentNode;
                mt.inArray(this, t) < 0 && (mt.cleanData(v(this)),
                r && r.replaceChild(e, this))
            }
            ), t)
        }
    }),
    mt.each({
        appendTo: "append",
        prependTo: "prepend",
        insertBefore: "before",
        insertAfter: "after",
        replaceAll: "replaceWith"
    }, (function(t, e) {
        mt.fn[t] = function(t) {
            for (var r, i = [], n = mt(t), s = n.length - 1, a = 0; a <= s; a++)
                r = a === s ? this : this.clone(!0),
                mt(n[a])[e](r),
                it.apply(i, r.get());
            return this.pushStack(i)
        }
    }
    ));
    var se = new RegExp("^(" + Bt + ")(?!px)[a-z%]+$","i")
      , ae = function(e) {
        var r = e.ownerDocument.defaultView;
        return r && r.opener || (r = t),
        r.getComputedStyle(e)
    }
      , oe = new RegExp(Nt.join("|"),"i");
    !function() {
        function e() {
            if (h) {
                l.style.cssText = "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",
                h.style.cssText = "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",
                Ot.appendChild(l).appendChild(h);
                var e = t.getComputedStyle(h);
                i = "1%" !== e.top,
                o = 12 === r(e.marginLeft),
                h.style.right = "60%",
                a = 36 === r(e.right),
                n = 36 === r(e.width),
                h.style.position = "absolute",
                s = 12 === r(h.offsetWidth / 3),
                Ot.removeChild(l),
                h = null
            }
        }
        function r(t) {
            return Math.round(parseFloat(t))
        }
        var i, n, s, a, o, l = Q.createElement("div"), h = Q.createElement("div");
        h.style && (h.style.backgroundClip = "content-box",
        h.cloneNode(!0).style.backgroundClip = "",
        pt.clearCloneStyle = "content-box" === h.style.backgroundClip,
        mt.extend(pt, {
            boxSizingReliable: function() {
                return e(),
                n
            },
            pixelBoxStyles: function() {
                return e(),
                a
            },
            pixelPosition: function() {
                return e(),
                i
            },
            reliableMarginLeft: function() {
                return e(),
                o
            },
            scrollboxSize: function() {
                return e(),
                s
            }
        }))
    }();
    var le = ["Webkit", "Moz", "ms"]
      , he = Q.createElement("div").style
      , pe = {}
      , ce = /^(none|table(?!-c[ea]).+)/
      , fe = /^--/
      , ue = {
        position: "absolute",
        visibility: "hidden",
        display: "block"
    }
      , de = {
        letterSpacing: "0",
        fontWeight: "400"
    };
    mt.extend({
        cssHooks: {
            opacity: {
                get: function(t, e) {
                    if (e) {
                        var r = F(t, "opacity");
                        return "" === r ? "1" : r
                    }
                }
            }
        },
        cssNumber: {
            animationIterationCount: !0,
            columnCount: !0,
            fillOpacity: !0,
            flexGrow: !0,
            flexShrink: !0,
            fontWeight: !0,
            gridArea: !0,
            gridColumn: !0,
            gridColumnEnd: !0,
            gridColumnStart: !0,
            gridRow: !0,
            gridRowEnd: !0,
            gridRowStart: !0,
            lineHeight: !0,
            opacity: !0,
            order: !0,
            orphans: !0,
            widows: !0,
            zIndex: !0,
            zoom: !0
        },
        cssProps: {},
        style: function(t, e, r, i) {
            if (t && 3 !== t.nodeType && 8 !== t.nodeType && t.style) {
                var n, s, a, o = u(e), l = fe.test(e), h = t.style;
                if (l || (e = V(o)),
                a = mt.cssHooks[e] || mt.cssHooks[o],
                void 0 === r)
                    return a && "get"in a && void 0 !== (n = a.get(t, !1, i)) ? n : h[e];
                "string" == (s = typeof r) && (n = Lt.exec(r)) && n[1] && (r = g(t, e, n),
                s = "number"),
                null != r && r == r && ("number" !== s || l || (r += n && n[3] || (mt.cssNumber[o] ? "" : "px")),
                pt.clearCloneStyle || "" !== r || 0 !== e.indexOf("background") || (h[e] = "inherit"),
                a && "set"in a && void 0 === (r = a.set(t, r, i)) || (l ? h.setProperty(e, r) : h[e] = r))
            }
        },
        css: function(t, e, r, i) {
            var n, s, a, o = u(e);
            return fe.test(e) || (e = V(o)),
            (a = mt.cssHooks[e] || mt.cssHooks[o]) && "get"in a && (n = a.get(t, !0, r)),
            void 0 === n && (n = F(t, e, i)),
            "normal" === n && e in de && (n = de[e]),
            "" === r || r ? (s = parseFloat(n),
            !0 === r || isFinite(s) ? s || 0 : n) : n
        }
    }),
    mt.each(["height", "width"], (function(t, e) {
        mt.cssHooks[e] = {
            get: function(t, r, i) {
                if (r)
                    return !ce.test(mt.css(t, "display")) || t.getClientRects().length && t.getBoundingClientRect().width ? L(t, e, i) : jt(t, ue, (function() {
                        return L(t, e, i)
                    }
                    ))
            },
            set: function(t, r, i) {
                var n, s = ae(t), a = !pt.scrollboxSize() && "absolute" === s.position, o = (a || i) && "border-box" === mt.css(t, "boxSizing", !1, s), l = i ? B(t, e, i, o, s) : 0;
                return o && a && (l -= Math.ceil(t["offset" + e[0].toUpperCase() + e.slice(1)] - parseFloat(s[e]) - B(t, e, "border", !1, s) - .5)),
                l && (n = Lt.exec(r)) && "px" !== (n[3] || "px") && (t.style[e] = r,
                r = mt.css(t, e)),
                R(0, r, l)
            }
        }
    }
    )),
    mt.cssHooks.marginLeft = I(pt.reliableMarginLeft, (function(t, e) {
        if (e)
            return (parseFloat(F(t, "marginLeft")) || t.getBoundingClientRect().left - jt(t, {
                marginLeft: 0
            }, (function() {
                return t.getBoundingClientRect().left
            }
            ))) + "px"
    }
    )),
    mt.each({
        margin: "",
        padding: "",
        border: "Width"
    }, (function(t, e) {
        mt.cssHooks[t + e] = {
            expand: function(r) {
                for (var i = 0, n = {}, s = "string" == typeof r ? r.split(" ") : [r]; i < 4; i++)
                    n[t + Nt[i] + e] = s[i] || s[i - 2] || s[0];
                return n
            }
        },
        "margin" !== t && (mt.cssHooks[t + e].set = R)
    }
    )),
    mt.fn.extend({
        css: function(t, e) {
            return kt(this, (function(t, e, r) {
                var i, n, s = {}, a = 0;
                if (Array.isArray(e)) {
                    for (i = ae(t),
                    n = e.length; a < n; a++)
                        s[e[a]] = mt.css(t, e[a], !1, i);
                    return s
                }
                return void 0 !== r ? mt.style(t, e, r) : mt.css(t, e)
            }
            ), t, e, 1 < arguments.length)
        }
    }),
    ((mt.Tween = N).prototype = {
        constructor: N,
        init: function(t, e, r, i, n, s) {
            this.elem = t,
            this.prop = r,
            this.easing = n || mt.easing._default,
            this.options = e,
            this.start = this.now = this.cur(),
            this.end = i,
            this.unit = s || (mt.cssNumber[r] ? "" : "px")
        },
        cur: function() {
            var t = N.propHooks[this.prop];
            return t && t.get ? t.get(this) : N.propHooks._default.get(this)
        },
        run: function(t) {
            var e, r = N.propHooks[this.prop];
            return this.options.duration ? this.pos = e = mt.easing[this.easing](t, this.options.duration * t, 0, 1, this.options.duration) : this.pos = e = t,
            this.now = (this.end - this.start) * e + this.start,
            this.options.step && this.options.step.call(this.elem, this.now, this),
            r && r.set ? r.set(this) : N.propHooks._default.set(this),
            this
        }
    }).init.prototype = N.prototype,
    (N.propHooks = {
        _default: {
            get: function(t) {
                var e;
                return 1 !== t.elem.nodeType || null != t.elem[t.prop] && null == t.elem.style[t.prop] ? t.elem[t.prop] : (e = mt.css(t.elem, t.prop, "")) && "auto" !== e ? e : 0
            },
            set: function(t) {
                mt.fx.step[t.prop] ? mt.fx.step[t.prop](t) : 1 !== t.elem.nodeType || !mt.cssHooks[t.prop] && null == t.elem.style[V(t.prop)] ? t.elem[t.prop] = t.now : mt.style(t.elem, t.prop, t.now + t.unit)
            }
        }
    }).scrollTop = N.propHooks.scrollLeft = {
        set: function(t) {
            t.elem.nodeType && t.elem.parentNode && (t.elem[t.prop] = t.now)
        }
    },
    mt.easing = {
        linear: function(t) {
            return t
        },
        swing: function(t) {
            return .5 - Math.cos(t * Math.PI) / 2
        },
        _default: "swing"
    },
    mt.fx = N.prototype.init,
    mt.fx.step = {};
    var me, ge, ye, ve, be = /^(?:toggle|show|hide)$/, xe = /queueHooks$/;
    mt.Animation = mt.extend(j, {
        tweeners: {
            "*": [function(t, e) {
                var r = this.createTween(t, e);
                return g(r.elem, t, Lt.exec(e), r),
                r
            }
            ]
        },
        tweener: function(t, e) {
            ct(t) ? (e = t,
            t = ["*"]) : t = t.match(wt);
            for (var r, i = 0, n = t.length; i < n; i++)
                r = t[i],
                j.tweeners[r] = j.tweeners[r] || [],
                j.tweeners[r].unshift(e)
        },
        prefilters: [function(t, e, r) {
            var i, n, s, a, o, l, h, p, c = "width"in e || "height"in e, f = this, u = {}, d = t.style, m = t.nodeType && Ht(t), g = Ft.get(t, "fxshow");
            for (i in r.queue || (null == (a = mt._queueHooks(t, "fx")).unqueued && (a.unqueued = 0,
            o = a.empty.fire,
            a.empty.fire = function() {
                a.unqueued || o()
            }
            ),
            a.unqueued++,
            f.always((function() {
                f.always((function() {
                    a.unqueued--,
                    mt.queue(t, "fx").length || a.empty.fire()
                }
                ))
            }
            ))),
            e)
                if (n = e[i],
                be.test(n)) {
                    if (delete e[i],
                    s = s || "toggle" === n,
                    n === (m ? "hide" : "show")) {
                        if ("show" !== n || !g || void 0 === g[i])
                            continue;
                        m = !0
                    }
                    u[i] = g && g[i] || mt.style(t, i)
                }
            if ((l = !mt.isEmptyObject(e)) || !mt.isEmptyObject(u))
                for (i in c && 1 === t.nodeType && (r.overflow = [d.overflow, d.overflowX, d.overflowY],
                null == (h = g && g.display) && (h = Ft.get(t, "display")),
                "none" === (p = mt.css(t, "display")) && (h ? p = h : (y([t], !0),
                h = t.style.display || h,
                p = mt.css(t, "display"),
                y([t]))),
                ("inline" === p || "inline-block" === p && null != h) && "none" === mt.css(t, "float") && (l || (f.done((function() {
                    d.display = h
                }
                )),
                null == h && (p = d.display,
                h = "none" === p ? "" : p)),
                d.display = "inline-block")),
                r.overflow && (d.overflow = "hidden",
                f.always((function() {
                    d.overflow = r.overflow[0],
                    d.overflowX = r.overflow[1],
                    d.overflowY = r.overflow[2]
                }
                ))),
                l = !1,
                u)
                    l || (g ? "hidden"in g && (m = g.hidden) : g = Ft.access(t, "fxshow", {
                        display: h
                    }),
                    s && (g.hidden = !m),
                    m && y([t], !0),
                    f.done((function() {
                        for (i in m || y([t]),
                        Ft.remove(t, "fxshow"),
                        u)
                            mt.style(t, i, u[i])
                    }
                    ))),
                    l = H(m ? g[i] : 0, i, f),
                    i in g || (g[i] = l.start,
                    m && (l.end = l.start,
                    l.start = 0))
        }
        ],
        prefilter: function(t, e) {
            e ? j.prefilters.unshift(t) : j.prefilters.push(t)
        }
    }),
    mt.speed = function(t, e, r) {
        var i = t && "object" == typeof t ? mt.extend({}, t) : {
            complete: r || !r && e || ct(t) && t,
            duration: t,
            easing: r && e || e && !ct(e) && e
        };
        return mt.fx.off ? i.duration = 0 : "number" != typeof i.duration && (i.duration in mt.fx.speeds ? i.duration = mt.fx.speeds[i.duration] : i.duration = mt.fx.speeds._default),
        null != i.queue && !0 !== i.queue || (i.queue = "fx"),
        i.old = i.complete,
        i.complete = function() {
            ct(i.old) && i.old.call(this),
            i.queue && mt.dequeue(this, i.queue)
        }
        ,
        i
    }
    ,
    mt.fn.extend({
        fadeTo: function(t, e, r, i) {
            return this.filter(Ht).css("opacity", 0).show().end().animate({
                opacity: e
            }, t, r, i)
        },
        animate: function(t, e, r, i) {
            var n = mt.isEmptyObject(t)
              , s = mt.speed(e, r, i)
              , a = function() {
                var e = j(this, mt.extend({}, t), s);
                (n || Ft.get(this, "finish")) && e.stop(!0)
            };
            return a.finish = a,
            n || !1 === s.queue ? this.each(a) : this.queue(s.queue, a)
        },
        stop: function(t, e, r) {
            var i = function(t) {
                var e = t.stop;
                delete t.stop,
                e(r)
            };
            return "string" != typeof t && (r = e,
            e = t,
            t = void 0),
            e && !1 !== t && this.queue(t || "fx", []),
            this.each((function() {
                var e = !0
                  , n = null != t && t + "queueHooks"
                  , s = mt.timers
                  , a = Ft.get(this);
                if (n)
                    a[n] && a[n].stop && i(a[n]);
                else
                    for (n in a)
                        a[n] && a[n].stop && xe.test(n) && i(a[n]);
                for (n = s.length; n--; )
                    s[n].elem !== this || null != t && s[n].queue !== t || (s[n].anim.stop(r),
                    e = !1,
                    s.splice(n, 1));
                !e && r || mt.dequeue(this, t)
            }
            ))
        },
        finish: function(t) {
            return !1 !== t && (t = t || "fx"),
            this.each((function() {
                var e, r = Ft.get(this), i = r[t + "queue"], n = r[t + "queueHooks"], s = mt.timers, a = i ? i.length : 0;
                for (r.finish = !0,
                mt.queue(this, t, []),
                n && n.stop && n.stop.call(this, !0),
                e = s.length; e--; )
                    s[e].elem === this && s[e].queue === t && (s[e].anim.stop(!0),
                    s.splice(e, 1));
                for (e = 0; e < a; e++)
                    i[e] && i[e].finish && i[e].finish.call(this);
                delete r.finish
            }
            ))
        }
    }),
    mt.each(["toggle", "show", "hide"], (function(t, e) {
        var r = mt.fn[e];
        mt.fn[e] = function(t, i, n) {
            return null == t || "boolean" == typeof t ? r.apply(this, arguments) : this.animate(G(e, !0), t, i, n)
        }
    }
    )),
    mt.each({
        slideDown: G("show"),
        slideUp: G("hide"),
        slideToggle: G("toggle"),
        fadeIn: {
            opacity: "show"
        },
        fadeOut: {
            opacity: "hide"
        },
        fadeToggle: {
            opacity: "toggle"
        }
    }, (function(t, e) {
        mt.fn[t] = function(t, r, i) {
            return this.animate(e, t, r, i)
        }
    }
    )),
    mt.timers = [],
    mt.fx.tick = function() {
        var t, e = 0, r = mt.timers;
        for (me = Date.now(); e < r.length; e++)
            (t = r[e])() || r[e] !== t || r.splice(e--, 1);
        r.length || mt.fx.stop(),
        me = void 0
    }
    ,
    mt.fx.timer = function(t) {
        mt.timers.push(t),
        mt.fx.start()
    }
    ,
    mt.fx.interval = 13,
    mt.fx.start = function() {
        ge || (ge = !0,
        O())
    }
    ,
    mt.fx.stop = function() {
        ge = null
    }
    ,
    mt.fx.speeds = {
        slow: 600,
        fast: 200,
        _default: 400
    },
    mt.fn.delay = function(e, r) {
        return e = mt.fx && mt.fx.speeds[e] || e,
        r = r || "fx",
        this.queue(r, (function(r, i) {
            var n = t.setTimeout(r, e);
            i.stop = function() {
                t.clearTimeout(n)
            }
        }
        ))
    }
    ,
    ye = Q.createElement("input"),
    ve = Q.createElement("select").appendChild(Q.createElement("option")),
    ye.type = "checkbox",
    pt.checkOn = "" !== ye.value,
    pt.optSelected = ve.selected,
    (ye = Q.createElement("input")).value = "t",
    ye.type = "radio",
    pt.radioValue = "t" === ye.value;
    var Se, Pe = mt.expr.attrHandle;
    mt.fn.extend({
        attr: function(t, e) {
            return kt(this, mt.attr, t, e, 1 < arguments.length)
        },
        removeAttr: function(t) {
            return this.each((function() {
                mt.removeAttr(this, t)
            }
            ))
        }
    }),
    mt.extend({
        attr: function(t, e, r) {
            var i, n, s = t.nodeType;
            if (3 !== s && 8 !== s && 2 !== s)
                return void 0 === t.getAttribute ? mt.prop(t, e, r) : (1 === s && mt.isXMLDoc(t) || (n = mt.attrHooks[e.toLowerCase()] || (mt.expr.match.bool.test(e) ? Se : void 0)),
                void 0 !== r ? null === r ? void mt.removeAttr(t, e) : n && "set"in n && void 0 !== (i = n.set(t, r, e)) ? i : (t.setAttribute(e, r + ""),
                r) : n && "get"in n && null !== (i = n.get(t, e)) ? i : null == (i = mt.find.attr(t, e)) ? void 0 : i)
        },
        attrHooks: {
            type: {
                set: function(t, e) {
                    if (!pt.radioValue && "radio" === e && s(t, "input")) {
                        var r = t.value;
                        return t.setAttribute("type", e),
                        r && (t.value = r),
                        e
                    }
                }
            }
        },
        removeAttr: function(t, e) {
            var r, i = 0, n = e && e.match(wt);
            if (n && 1 === t.nodeType)
                for (; r = n[i++]; )
                    t.removeAttribute(r)
        }
    }),
    Se = {
        set: function(t, e, r) {
            return !1 === e ? mt.removeAttr(t, r) : t.setAttribute(r, r),
            r
        }
    },
    mt.each(mt.expr.match.bool.source.match(/\w+/g), (function(t, e) {
        var r = Pe[e] || mt.find.attr;
        Pe[e] = function(t, e, i) {
            var n, s, a = e.toLowerCase();
            return i || (s = Pe[a],
            Pe[a] = n,
            n = null != r(t, e, i) ? a : null,
            Pe[a] = s),
            n
        }
    }
    ));
    var Ee = /^(?:input|select|textarea|button)$/i
      , Ce = /^(?:a|area)$/i;
    mt.fn.extend({
        prop: function(t, e) {
            return kt(this, mt.prop, t, e, 1 < arguments.length)
        },
        removeProp: function(t) {
            return this.each((function() {
                delete this[mt.propFix[t] || t]
            }
            ))
        }
    }),
    mt.extend({
        prop: function(t, e, r) {
            var i, n, s = t.nodeType;
            if (3 !== s && 8 !== s && 2 !== s)
                return 1 === s && mt.isXMLDoc(t) || (e = mt.propFix[e] || e,
                n = mt.propHooks[e]),
                void 0 !== r ? n && "set"in n && void 0 !== (i = n.set(t, r, e)) ? i : t[e] = r : n && "get"in n && null !== (i = n.get(t, e)) ? i : t[e]
        },
        propHooks: {
            tabIndex: {
                get: function(t) {
                    var e = mt.find.attr(t, "tabindex");
                    return e ? parseInt(e, 10) : Ee.test(t.nodeName) || Ce.test(t.nodeName) && t.href ? 0 : -1
                }
            }
        },
        propFix: {
            for: "htmlFor",
            class: "className"
        }
    }),
    pt.optSelected || (mt.propHooks.selected = {
        get: function(t) {
            var e = t.parentNode;
            return e && e.parentNode && e.parentNode.selectedIndex,
            null
        },
        set: function(t) {
            var e = t.parentNode;
            e && (e.selectedIndex,
            e.parentNode && e.parentNode.selectedIndex)
        }
    }),
    mt.each(["tabIndex", "readOnly", "maxLength", "cellSpacing", "cellPadding", "rowSpan", "colSpan", "useMap", "frameBorder", "contentEditable"], (function() {
        mt.propFix[this.toLowerCase()] = this
    }
    )),
    mt.fn.extend({
        addClass: function(t) {
            var e, r, i, n, s, a, o, l = 0;
            if (ct(t))
                return this.each((function(e) {
                    mt(this).addClass(t.call(this, e, W(this)))
                }
                ));
            if ((e = X(t)).length)
                for (; r = this[l++]; )
                    if (n = W(r),
                    i = 1 === r.nodeType && " " + q(n) + " ") {
                        for (a = 0; s = e[a++]; )
                            i.indexOf(" " + s + " ") < 0 && (i += s + " ");
                        n !== (o = q(i)) && r.setAttribute("class", o)
                    }
            return this
        },
        removeClass: function(t) {
            var e, r, i, n, s, a, o, l = 0;
            if (ct(t))
                return this.each((function(e) {
                    mt(this).removeClass(t.call(this, e, W(this)))
                }
                ));
            if (!arguments.length)
                return this.attr("class", "");
            if ((e = X(t)).length)
                for (; r = this[l++]; )
                    if (n = W(r),
                    i = 1 === r.nodeType && " " + q(n) + " ") {
                        for (a = 0; s = e[a++]; )
                            for (; -1 < i.indexOf(" " + s + " "); )
                                i = i.replace(" " + s + " ", " ");
                        n !== (o = q(i)) && r.setAttribute("class", o)
                    }
            return this
        },
        toggleClass: function(t, e) {
            var r = typeof t
              , i = "string" === r || Array.isArray(t);
            return "boolean" == typeof e && i ? e ? this.addClass(t) : this.removeClass(t) : ct(t) ? this.each((function(r) {
                mt(this).toggleClass(t.call(this, r, W(this), e), e)
            }
            )) : this.each((function() {
                var e, n, s, a;
                if (i)
                    for (n = 0,
                    s = mt(this),
                    a = X(t); e = a[n++]; )
                        s.hasClass(e) ? s.removeClass(e) : s.addClass(e);
                else
                    void 0 !== t && "boolean" !== r || ((e = W(this)) && Ft.set(this, "__className__", e),
                    this.setAttribute && this.setAttribute("class", e || !1 === t ? "" : Ft.get(this, "__className__") || ""))
            }
            ))
        },
        hasClass: function(t) {
            var e, r, i = 0;
            for (e = " " + t + " "; r = this[i++]; )
                if (1 === r.nodeType && -1 < (" " + q(W(r)) + " ").indexOf(e))
                    return !0;
            return !1
        }
    });
    var Te = /\r/g;
    mt.fn.extend({
        val: function(t) {
            var e, r, i, n = this[0];
            return arguments.length ? (i = ct(t),
            this.each((function(r) {
                var n;
                1 === this.nodeType && (null == (n = i ? t.call(this, r, mt(this).val()) : t) ? n = "" : "number" == typeof n ? n += "" : Array.isArray(n) && (n = mt.map(n, (function(t) {
                    return null == t ? "" : t + ""
                }
                ))),
                (e = mt.valHooks[this.type] || mt.valHooks[this.nodeName.toLowerCase()]) && "set"in e && void 0 !== e.set(this, n, "value") || (this.value = n))
            }
            ))) : n ? (e = mt.valHooks[n.type] || mt.valHooks[n.nodeName.toLowerCase()]) && "get"in e && void 0 !== (r = e.get(n, "value")) ? r : "string" == typeof (r = n.value) ? r.replace(Te, "") : null == r ? "" : r : void 0
        }
    }),
    mt.extend({
        valHooks: {
            option: {
                get: function(t) {
                    var e = mt.find.attr(t, "value");
                    return null != e ? e : q(mt.text(t))
                }
            },
            select: {
                get: function(t) {
                    var e, r, i, n = t.options, a = t.selectedIndex, o = "select-one" === t.type, l = o ? null : [], h = o ? a + 1 : n.length;
                    for (i = a < 0 ? h : o ? a : 0; i < h; i++)
                        if (((r = n[i]).selected || i === a) && !r.disabled && (!r.parentNode.disabled || !s(r.parentNode, "optgroup"))) {
                            if (e = mt(r).val(),
                            o)
                                return e;
                            l.push(e)
                        }
                    return l
                },
                set: function(t, e) {
                    for (var r, i, n = t.options, s = mt.makeArray(e), a = n.length; a--; )
                        ((i = n[a]).selected = -1 < mt.inArray(mt.valHooks.option.get(i), s)) && (r = !0);
                    return r || (t.selectedIndex = -1),
                    s
                }
            }
        }
    }),
    mt.each(["radio", "checkbox"], (function() {
        mt.valHooks[this] = {
            set: function(t, e) {
                if (Array.isArray(e))
                    return t.checked = -1 < mt.inArray(mt(t).val(), e)
            }
        },
        pt.checkOn || (mt.valHooks[this].get = function(t) {
            return null === t.getAttribute("value") ? "on" : t.value
        }
        )
    }
    )),
    pt.focusin = "onfocusin"in t;
    var we = /^(?:focusinfocus|focusoutblur)$/
      , Ae = function(t) {
        t.stopPropagation()
    };
    mt.extend(mt.event, {
        trigger: function(e, r, i, n) {
            var s, a, o, l, h, p, c, f, u = [i || Q], d = ot.call(e, "type") ? e.type : e, m = ot.call(e, "namespace") ? e.namespace.split(".") : [];
            if (a = f = o = i = i || Q,
            3 !== i.nodeType && 8 !== i.nodeType && !we.test(d + mt.event.triggered) && (-1 < d.indexOf(".") && (d = (m = d.split(".")).shift(),
            m.sort()),
            h = d.indexOf(":") < 0 && "on" + d,
            (e = e[mt.expando] ? e : new mt.Event(d,"object" == typeof e && e)).isTrigger = n ? 2 : 3,
            e.namespace = m.join("."),
            e.rnamespace = e.namespace ? new RegExp("(^|\\.)" + m.join("\\.(?:.*\\.|)") + "(\\.|$)") : null,
            e.result = void 0,
            e.target || (e.target = i),
            r = null == r ? [e] : mt.makeArray(r, [e]),
            c = mt.event.special[d] || {},
            n || !c.trigger || !1 !== c.trigger.apply(i, r))) {
                if (!n && !c.noBubble && !ft(i)) {
                    for (l = c.delegateType || d,
                    we.test(l + d) || (a = a.parentNode); a; a = a.parentNode)
                        u.push(a),
                        o = a;
                    o === (i.ownerDocument || Q) && u.push(o.defaultView || o.parentWindow || t)
                }
                for (s = 0; (a = u[s++]) && !e.isPropagationStopped(); )
                    f = a,
                    e.type = 1 < s ? l : c.bindType || d,
                    (p = (Ft.get(a, "events") || {})[e.type] && Ft.get(a, "handle")) && p.apply(a, r),
                    (p = h && a[h]) && p.apply && Mt(a) && (e.result = p.apply(a, r),
                    !1 === e.result && e.preventDefault());
                return e.type = d,
                n || e.isDefaultPrevented() || c._default && !1 !== c._default.apply(u.pop(), r) || !Mt(i) || h && ct(i[d]) && !ft(i) && ((o = i[h]) && (i[h] = null),
                mt.event.triggered = d,
                e.isPropagationStopped() && f.addEventListener(d, Ae),
                i[d](),
                e.isPropagationStopped() && f.removeEventListener(d, Ae),
                mt.event.triggered = void 0,
                o && (i[h] = o)),
                e.result
            }
        },
        simulate: function(t, e, r) {
            var i = mt.extend(new mt.Event, r, {
                type: t,
                isSimulated: !0
            });
            mt.event.trigger(i, null, e)
        }
    }),
    mt.fn.extend({
        trigger: function(t, e) {
            return this.each((function() {
                mt.event.trigger(t, e, this)
            }
            ))
        },
        triggerHandler: function(t, e) {
            var r = this[0];
            if (r)
                return mt.event.trigger(t, e, r, !0)
        }
    }),
    pt.focusin || mt.each({
        focus: "focusin",
        blur: "focusout"
    }, (function(t, e) {
        var r = function(t) {
            mt.event.simulate(e, t.target, mt.event.fix(t))
        };
        mt.event.special[e] = {
            setup: function() {
                var i = this.ownerDocument || this
                  , n = Ft.access(i, e);
                n || i.addEventListener(t, r, !0),
                Ft.access(i, e, (n || 0) + 1)
            },
            teardown: function() {
                var i = this.ownerDocument || this
                  , n = Ft.access(i, e) - 1;
                n ? Ft.access(i, e, n) : (i.removeEventListener(t, r, !0),
                Ft.remove(i, e))
            }
        }
    }
    ));
    var ke = t.location
      , _e = Date.now()
      , De = /\?/;
    mt.parseXML = function(e) {
        var r;
        if (!e || "string" != typeof e)
            return null;
        try {
            r = (new t.DOMParser).parseFromString(e, "text/xml")
        } catch (e) {
            r = void 0
        }
        return r && !r.getElementsByTagName("parsererror").length || mt.error("Invalid XML: " + e),
        r
    }
    ;
    var Me = /\[\]$/
      , Fe = /\r?\n/g
      , Ie = /^(?:submit|button|image|reset|file)$/i
      , Ve = /^(?:input|select|textarea|keygen)/i;
    mt.param = function(t, e) {
        var r, i = [], n = function(t, e) {
            var r = ct(e) ? e() : e;
            i[i.length] = encodeURIComponent(t) + "=" + encodeURIComponent(null == r ? "" : r)
        };
        if (null == t)
            return "";
        if (Array.isArray(t) || t.jquery && !mt.isPlainObject(t))
            mt.each(t, (function() {
                n(this.name, this.value)
            }
            ));
        else
            for (r in t)
                Y(r, t[r], e, n);
        return i.join("&")
    }
    ,
    mt.fn.extend({
        serialize: function() {
            return mt.param(this.serializeArray())
        },
        serializeArray: function() {
            return this.map((function() {
                var t = mt.prop(this, "elements");
                return t ? mt.makeArray(t) : this
            }
            )).filter((function() {
                var t = this.type;
                return this.name && !mt(this).is(":disabled") && Ve.test(this.nodeName) && !Ie.test(t) && (this.checked || !Wt.test(t))
            }
            )).map((function(t, e) {
                var r = mt(this).val();
                return null == r ? null : Array.isArray(r) ? mt.map(r, (function(t) {
                    return {
                        name: e.name,
                        value: t.replace(Fe, "\r\n")
                    }
                }
                )) : {
                    name: e.name,
                    value: r.replace(Fe, "\r\n")
                }
            }
            )).get()
        }
    });
    var Re = /%20/g
      , Be = /#.*$/
      , Le = /([?&])_=[^&]*/
      , Ne = /^(.*?):[ \t]*([^\r\n]*)$/gm
      , Oe = /^(?:GET|HEAD)$/
      , ze = /^\/\//
      , Ge = {}
      , He = {}
      , je = "*/".concat("*")
      , qe = Q.createElement("a");
    qe.href = ke.href,
    mt.extend({
        active: 0,
        lastModified: {},
        etag: {},
        ajaxSettings: {
            url: ke.href,
            type: "GET",
            isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(ke.protocol),
            global: !0,
            processData: !0,
            async: !0,
            contentType: "application/x-www-form-urlencoded; charset=UTF-8",
            accepts: {
                "*": je,
                text: "text/plain",
                html: "text/html",
                xml: "application/xml, text/xml",
                json: "application/json, text/javascript"
            },
            contents: {
                xml: /\bxml\b/,
                html: /\bhtml/,
                json: /\bjson\b/
            },
            responseFields: {
                xml: "responseXML",
                text: "responseText",
                json: "responseJSON"
            },
            converters: {
                "* text": String,
                "text html": !0,
                "text json": JSON.parse,
                "text xml": mt.parseXML
            },
            flatOptions: {
                url: !0,
                context: !0
            }
        },
        ajaxSetup: function(t, e) {
            return e ? K(K(t, mt.ajaxSettings), e) : K(mt.ajaxSettings, t)
        },
        ajaxPrefilter: U(Ge),
        ajaxTransport: U(He),
        ajax: function(e, r) {
            function i(e, r, i, o) {
                var h, f, u, x, S, P = r;
                p || (p = !0,
                l && t.clearTimeout(l),
                n = void 0,
                a = o || "",
                E.readyState = 0 < e ? 4 : 0,
                h = 200 <= e && e < 300 || 304 === e,
                i && (x = function(t, e, r) {
                    for (var i, n, s, a, o = t.contents, l = t.dataTypes; "*" === l[0]; )
                        l.shift(),
                        void 0 === i && (i = t.mimeType || e.getResponseHeader("Content-Type"));
                    if (i)
                        for (n in o)
                            if (o[n] && o[n].test(i)) {
                                l.unshift(n);
                                break
                            }
                    if (l[0]in r)
                        s = l[0];
                    else {
                        for (n in r) {
                            if (!l[0] || t.converters[n + " " + l[0]]) {
                                s = n;
                                break
                            }
                            a || (a = n)
                        }
                        s = s || a
                    }
                    if (s)
                        return s !== l[0] && l.unshift(s),
                        r[s]
                }(d, E, i)),
                x = function(t, e, r, i) {
                    var n, s, a, o, l, h = {}, p = t.dataTypes.slice();
                    if (p[1])
                        for (a in t.converters)
                            h[a.toLowerCase()] = t.converters[a];
                    for (s = p.shift(); s; )
                        if (t.responseFields[s] && (r[t.responseFields[s]] = e),
                        !l && i && t.dataFilter && (e = t.dataFilter(e, t.dataType)),
                        l = s,
                        s = p.shift())
                            if ("*" === s)
                                s = l;
                            else if ("*" !== l && l !== s) {
                                if (!(a = h[l + " " + s] || h["* " + s]))
                                    for (n in h)
                                        if ((o = n.split(" "))[1] === s && (a = h[l + " " + o[0]] || h["* " + o[0]])) {
                                            !0 === a ? a = h[n] : !0 !== h[n] && (s = o[0],
                                            p.unshift(o[1]));
                                            break
                                        }
                                if (!0 !== a)
                                    if (a && t.throws)
                                        e = a(e);
                                    else
                                        try {
                                            e = a(e)
                                        } catch (t) {
                                            return {
                                                state: "parsererror",
                                                error: a ? t : "No conversion from " + l + " to " + s
                                            }
                                        }
                            }
                    return {
                        state: "success",
                        data: e
                    }
                }(d, x, E, h),
                h ? (d.ifModified && ((S = E.getResponseHeader("Last-Modified")) && (mt.lastModified[s] = S),
                (S = E.getResponseHeader("etag")) && (mt.etag[s] = S)),
                204 === e || "HEAD" === d.type ? P = "nocontent" : 304 === e ? P = "notmodified" : (P = x.state,
                f = x.data,
                h = !(u = x.error))) : (u = P,
                !e && P || (P = "error",
                e < 0 && (e = 0))),
                E.status = e,
                E.statusText = (r || P) + "",
                h ? y.resolveWith(m, [f, P, E]) : y.rejectWith(m, [E, P, u]),
                E.statusCode(b),
                b = void 0,
                c && g.trigger(h ? "ajaxSuccess" : "ajaxError", [E, d, h ? f : u]),
                v.fireWith(m, [E, P]),
                c && (g.trigger("ajaxComplete", [E, d]),
                --mt.active || mt.event.trigger("ajaxStop")))
            }
            "object" == typeof e && (r = e,
            e = void 0),
            r = r || {};
            var n, s, a, o, l, h, p, c, f, u, d = mt.ajaxSetup({}, r), m = d.context || d, g = d.context && (m.nodeType || m.jquery) ? mt(m) : mt.event, y = mt.Deferred(), v = mt.Callbacks("once memory"), b = d.statusCode || {}, x = {}, S = {}, P = "canceled", E = {
                readyState: 0,
                getResponseHeader: function(t) {
                    var e;
                    if (p) {
                        if (!o)
                            for (o = {}; e = Ne.exec(a); )
                                o[e[1].toLowerCase() + " "] = (o[e[1].toLowerCase() + " "] || []).concat(e[2]);
                        e = o[t.toLowerCase() + " "]
                    }
                    return null == e ? null : e.join(", ")
                },
                getAllResponseHeaders: function() {
                    return p ? a : null
                },
                setRequestHeader: function(t, e) {
                    return null == p && (t = S[t.toLowerCase()] = S[t.toLowerCase()] || t,
                    x[t] = e),
                    this
                },
                overrideMimeType: function(t) {
                    return null == p && (d.mimeType = t),
                    this
                },
                statusCode: function(t) {
                    var e;
                    if (t)
                        if (p)
                            E.always(t[E.status]);
                        else
                            for (e in t)
                                b[e] = [b[e], t[e]];
                    return this
                },
                abort: function(t) {
                    var e = t || P;
                    return n && n.abort(e),
                    i(0, e),
                    this
                }
            };
            if (y.promise(E),
            d.url = ((e || d.url || ke.href) + "").replace(ze, ke.protocol + "//"),
            d.type = r.method || r.type || d.method || d.type,
            d.dataTypes = (d.dataType || "*").toLowerCase().match(wt) || [""],
            null == d.crossDomain) {
                h = Q.createElement("a");
                try {
                    h.href = d.url,
                    h.href = h.href,
                    d.crossDomain = qe.protocol + "//" + qe.host != h.protocol + "//" + h.host
                } catch (e) {
                    d.crossDomain = !0
                }
            }
            if (d.data && d.processData && "string" != typeof d.data && (d.data = mt.param(d.data, d.traditional)),
            Z(Ge, d, r, E),
            p)
                return E;
            for (f in (c = mt.event && d.global) && 0 == mt.active++ && mt.event.trigger("ajaxStart"),
            d.type = d.type.toUpperCase(),
            d.hasContent = !Oe.test(d.type),
            s = d.url.replace(Be, ""),
            d.hasContent ? d.data && d.processData && 0 === (d.contentType || "").indexOf("application/x-www-form-urlencoded") && (d.data = d.data.replace(Re, "+")) : (u = d.url.slice(s.length),
            d.data && (d.processData || "string" == typeof d.data) && (s += (De.test(s) ? "&" : "?") + d.data,
            delete d.data),
            !1 === d.cache && (s = s.replace(Le, "$1"),
            u = (De.test(s) ? "&" : "?") + "_=" + _e++ + u),
            d.url = s + u),
            d.ifModified && (mt.lastModified[s] && E.setRequestHeader("If-Modified-Since", mt.lastModified[s]),
            mt.etag[s] && E.setRequestHeader("If-None-Match", mt.etag[s])),
            (d.data && d.hasContent && !1 !== d.contentType || r.contentType) && E.setRequestHeader("Content-Type", d.contentType),
            E.setRequestHeader("Accept", d.dataTypes[0] && d.accepts[d.dataTypes[0]] ? d.accepts[d.dataTypes[0]] + ("*" !== d.dataTypes[0] ? ", " + je + "; q=0.01" : "") : d.accepts["*"]),
            d.headers)
                E.setRequestHeader(f, d.headers[f]);
            if (d.beforeSend && (!1 === d.beforeSend.call(m, E, d) || p))
                return E.abort();
            if (P = "abort",
            v.add(d.complete),
            E.done(d.success),
            E.fail(d.error),
            n = Z(He, d, r, E)) {
                if (E.readyState = 1,
                c && g.trigger("ajaxSend", [E, d]),
                p)
                    return E;
                d.async && 0 < d.timeout && (l = t.setTimeout((function() {
                    E.abort("timeout")
                }
                ), d.timeout));
                try {
                    p = !1,
                    n.send(x, i)
                } catch (e) {
                    if (p)
                        throw e;
                    i(-1, e)
                }
            } else
                i(-1, "No Transport");
            return E
        },
        getJSON: function(t, e, r) {
            return mt.get(t, e, r, "json")
        },
        getScript: function(t, e) {
            return mt.get(t, void 0, e, "script")
        }
    }),
    mt.each(["get", "post"], (function(t, e) {
        mt[e] = function(t, r, i, n) {
            return ct(r) && (n = n || i,
            i = r,
            r = void 0),
            mt.ajax(mt.extend({
                url: t,
                type: e,
                dataType: n,
                data: r,
                success: i
            }, mt.isPlainObject(t) && t))
        }
    }
    )),
    mt._evalUrl = function(t, e) {
        return mt.ajax({
            url: t,
            type: "GET",
            dataType: "script",
            cache: !0,
            async: !1,
            global: !1,
            converters: {
                "text script": function() {}
            },
            dataFilter: function(t) {
                mt.globalEval(t, e)
            }
        })
    }
    ,
    mt.fn.extend({
        wrapAll: function(t) {
            var e;
            return this[0] && (ct(t) && (t = t.call(this[0])),
            e = mt(t, this[0].ownerDocument).eq(0).clone(!0),
            this[0].parentNode && e.insertBefore(this[0]),
            e.map((function() {
                for (var t = this; t.firstElementChild; )
                    t = t.firstElementChild;
                return t
            }
            )).append(this)),
            this
        },
        wrapInner: function(t) {
            return ct(t) ? this.each((function(e) {
                mt(this).wrapInner(t.call(this, e))
            }
            )) : this.each((function() {
                var e = mt(this)
                  , r = e.contents();
                r.length ? r.wrapAll(t) : e.append(t)
            }
            ))
        },
        wrap: function(t) {
            var e = ct(t);
            return this.each((function(r) {
                mt(this).wrapAll(e ? t.call(this, r) : t)
            }
            ))
        },
        unwrap: function(t) {
            return this.parent(t).not("body").each((function() {
                mt(this).replaceWith(this.childNodes)
            }
            )),
            this
        }
    }),
    mt.expr.pseudos.hidden = function(t) {
        return !mt.expr.pseudos.visible(t)
    }
    ,
    mt.expr.pseudos.visible = function(t) {
        return !!(t.offsetWidth || t.offsetHeight || t.getClientRects().length)
    }
    ,
    mt.ajaxSettings.xhr = function() {
        try {
            return new t.XMLHttpRequest
        } catch (t) {}
    }
    ;
    var We = {
        0: 200,
        1223: 204
    }
      , $e = mt.ajaxSettings.xhr();
    pt.cors = !!$e && "withCredentials"in $e,
    pt.ajax = $e = !!$e,
    mt.ajaxTransport((function(e) {
        var r, i;
        if (pt.cors || $e && !e.crossDomain)
            return {
                send: function(n, s) {
                    var a, o = e.xhr();
                    if (o.open(e.type, e.url, e.async, e.username, e.password),
                    e.xhrFields)
                        for (a in e.xhrFields)
                            o[a] = e.xhrFields[a];
                    for (a in e.mimeType && o.overrideMimeType && o.overrideMimeType(e.mimeType),
                    e.crossDomain || n["X-Requested-With"] || (n["X-Requested-With"] = "XMLHttpRequest"),
                    n)
                        o.setRequestHeader(a, n[a]);
                    r = function(t) {
                        return function() {
                            r && (r = i = o.onload = o.onerror = o.onabort = o.ontimeout = o.onreadystatechange = null,
                            "abort" === t ? o.abort() : "error" === t ? "number" != typeof o.status ? s(0, "error") : s(o.status, o.statusText) : s(We[o.status] || o.status, o.statusText, "text" !== (o.responseType || "text") || "string" != typeof o.responseText ? {
                                binary: o.response
                            } : {
                                text: o.responseText
                            }, o.getAllResponseHeaders()))
                        }
                    }
                    ,
                    o.onload = r(),
                    i = o.onerror = o.ontimeout = r("error"),
                    void 0 !== o.onabort ? o.onabort = i : o.onreadystatechange = function() {
                        4 === o.readyState && t.setTimeout((function() {
                            r && i()
                        }
                        ))
                    }
                    ,
                    r = r("abort");
                    try {
                        o.send(e.hasContent && e.data || null)
                    } catch (n) {
                        if (r)
                            throw n
                    }
                },
                abort: function() {
                    r && r()
                }
            }
    }
    )),
    mt.ajaxPrefilter((function(t) {
        t.crossDomain && (t.contents.script = !1)
    }
    )),
    mt.ajaxSetup({
        accepts: {
            script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
        },
        contents: {
            script: /\b(?:java|ecma)script\b/
        },
        converters: {
            "text script": function(t) {
                return mt.globalEval(t),
                t
            }
        }
    }),
    mt.ajaxPrefilter("script", (function(t) {
        void 0 === t.cache && (t.cache = !1),
        t.crossDomain && (t.type = "GET")
    }
    )),
    mt.ajaxTransport("script", (function(t) {
        var e, r;
        if (t.crossDomain || t.scriptAttrs)
            return {
                send: function(i, n) {
                    e = mt("<script>").attr(t.scriptAttrs || {}).prop({
                        charset: t.scriptCharset,
                        src: t.url
                    }).on("load error", r = function(t) {
                        e.remove(),
                        r = null,
                        t && n("error" === t.type ? 404 : 200, t.type)
                    }
                    ),
                    Q.head.appendChild(e[0])
                },
                abort: function() {
                    r && r()
                }
            }
    }
    ));
    var Xe, Ye = [], Ue = /(=)\?(?=&|$)|\?\?/;
    mt.ajaxSetup({
        jsonp: "callback",
        jsonpCallback: function() {
            var t = Ye.pop() || mt.expando + "_" + _e++;
            return this[t] = !0,
            t
        }
    }),
    mt.ajaxPrefilter("json jsonp", (function(e, r, i) {
        var n, s, a, o = !1 !== e.jsonp && (Ue.test(e.url) ? "url" : "string" == typeof e.data && 0 === (e.contentType || "").indexOf("application/x-www-form-urlencoded") && Ue.test(e.data) && "data");
        if (o || "jsonp" === e.dataTypes[0])
            return n = e.jsonpCallback = ct(e.jsonpCallback) ? e.jsonpCallback() : e.jsonpCallback,
            o ? e[o] = e[o].replace(Ue, "$1" + n) : !1 !== e.jsonp && (e.url += (De.test(e.url) ? "&" : "?") + e.jsonp + "=" + n),
            e.converters["script json"] = function() {
                return a || mt.error(n + " was not called"),
                a[0]
            }
            ,
            e.dataTypes[0] = "json",
            s = t[n],
            t[n] = function() {
                a = arguments
            }
            ,
            i.always((function() {
                void 0 === s ? mt(t).removeProp(n) : t[n] = s,
                e[n] && (e.jsonpCallback = r.jsonpCallback,
                Ye.push(n)),
                a && ct(s) && s(a[0]),
                a = s = void 0
            }
            )),
            "script"
    }
    )),
    pt.createHTMLDocument = ((Xe = Q.implementation.createHTMLDocument("").body).innerHTML = "<form></form><form></form>",
    2 === Xe.childNodes.length),
    mt.parseHTML = function(t, e, r) {
        return "string" != typeof t ? [] : ("boolean" == typeof e && (r = e,
        e = !1),
        e || (pt.createHTMLDocument ? ((i = (e = Q.implementation.createHTMLDocument("")).createElement("base")).href = Q.location.href,
        e.head.appendChild(i)) : e = Q),
        s = !r && [],
        (n = St.exec(t)) ? [e.createElement(n[1])] : (n = x([t], e, s),
        s && s.length && mt(s).remove(),
        mt.merge([], n.childNodes)));
        var i, n, s
    }
    ,
    mt.fn.load = function(t, e, r) {
        var i, n, s, a = this, o = t.indexOf(" ");
        return -1 < o && (i = q(t.slice(o)),
        t = t.slice(0, o)),
        ct(e) ? (r = e,
        e = void 0) : e && "object" == typeof e && (n = "POST"),
        0 < a.length && mt.ajax({
            url: t,
            type: n || "GET",
            dataType: "html",
            data: e
        }).done((function(t) {
            s = arguments,
            a.html(i ? mt("<div>").append(mt.parseHTML(t)).find(i) : t)
        }
        )).always(r && function(t, e) {
            a.each((function() {
                r.apply(this, s || [t.responseText, e, t])
            }
            ))
        }
        ),
        this
    }
    ,
    mt.each(["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"], (function(t, e) {
        mt.fn[e] = function(t) {
            return this.on(e, t)
        }
    }
    )),
    mt.expr.pseudos.animated = function(t) {
        return mt.grep(mt.timers, (function(e) {
            return t === e.elem
        }
        )).length
    }
    ,
    mt.offset = {
        setOffset: function(t, e, r) {
            var i, n, s, a, o, l, h = mt.css(t, "position"), p = mt(t), c = {};
            "static" === h && (t.style.position = "relative"),
            o = p.offset(),
            s = mt.css(t, "top"),
            l = mt.css(t, "left"),
            ("absolute" === h || "fixed" === h) && -1 < (s + l).indexOf("auto") ? (a = (i = p.position()).top,
            n = i.left) : (a = parseFloat(s) || 0,
            n = parseFloat(l) || 0),
            ct(e) && (e = e.call(t, r, mt.extend({}, o))),
            null != e.top && (c.top = e.top - o.top + a),
            null != e.left && (c.left = e.left - o.left + n),
            "using"in e ? e.using.call(t, c) : p.css(c)
        }
    },
    mt.fn.extend({
        offset: function(t) {
            if (arguments.length)
                return void 0 === t ? this : this.each((function(e) {
                    mt.offset.setOffset(this, t, e)
                }
                ));
            var e, r, i = this[0];
            return i ? i.getClientRects().length ? (e = i.getBoundingClientRect(),
            r = i.ownerDocument.defaultView,
            {
                top: e.top + r.pageYOffset,
                left: e.left + r.pageXOffset
            }) : {
                top: 0,
                left: 0
            } : void 0
        },
        position: function() {
            if (this[0]) {
                var t, e, r, i = this[0], n = {
                    top: 0,
                    left: 0
                };
                if ("fixed" === mt.css(i, "position"))
                    e = i.getBoundingClientRect();
                else {
                    for (e = this.offset(),
                    r = i.ownerDocument,
                    t = i.offsetParent || r.documentElement; t && (t === r.body || t === r.documentElement) && "static" === mt.css(t, "position"); )
                        t = t.parentNode;
                    t && t !== i && 1 === t.nodeType && ((n = mt(t).offset()).top += mt.css(t, "borderTopWidth", !0),
                    n.left += mt.css(t, "borderLeftWidth", !0))
                }
                return {
                    top: e.top - n.top - mt.css(i, "marginTop", !0),
                    left: e.left - n.left - mt.css(i, "marginLeft", !0)
                }
            }
        },
        offsetParent: function() {
            return this.map((function() {
                for (var t = this.offsetParent; t && "static" === mt.css(t, "position"); )
                    t = t.offsetParent;
                return t || Ot
            }
            ))
        }
    }),
    mt.each({
        scrollLeft: "pageXOffset",
        scrollTop: "pageYOffset"
    }, (function(t, e) {
        var r = "pageYOffset" === e;
        mt.fn[t] = function(i) {
            return kt(this, (function(t, i, n) {
                var s;
                if (ft(t) ? s = t : 9 === t.nodeType && (s = t.defaultView),
                void 0 === n)
                    return s ? s[e] : t[i];
                s ? s.scrollTo(r ? s.pageXOffset : n, r ? n : s.pageYOffset) : t[i] = n
            }
            ), t, i, arguments.length)
        }
    }
    )),
    mt.each(["top", "left"], (function(t, e) {
        mt.cssHooks[e] = I(pt.pixelPosition, (function(t, r) {
            if (r)
                return r = F(t, e),
                se.test(r) ? mt(t).position()[e] + "px" : r
        }
        ))
    }
    )),
    mt.each({
        Height: "height",
        Width: "width"
    }, (function(t, e) {
        mt.each({
            padding: "inner" + t,
            content: e,
            "": "outer" + t
        }, (function(r, i) {
            mt.fn[i] = function(n, s) {
                var a = arguments.length && (r || "boolean" != typeof n)
                  , o = r || (!0 === n || !0 === s ? "margin" : "border");
                return kt(this, (function(e, r, n) {
                    var s;
                    return ft(e) ? 0 === i.indexOf("outer") ? e["inner" + t] : e.document.documentElement["client" + t] : 9 === e.nodeType ? (s = e.documentElement,
                    Math.max(e.body["scroll" + t], s["scroll" + t], e.body["offset" + t], s["offset" + t], s["client" + t])) : void 0 === n ? mt.css(e, r, o) : mt.style(e, r, n, o)
                }
                ), e, a ? n : void 0, a)
            }
        }
        ))
    }
    )),
    mt.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "), (function(t, e) {
        mt.fn[e] = function(t, r) {
            return 0 < arguments.length ? this.on(e, null, t, r) : this.trigger(e)
        }
    }
    )),
    mt.fn.extend({
        hover: function(t, e) {
            return this.mouseenter(t).mouseleave(e || t)
        }
    }),
    mt.fn.extend({
        bind: function(t, e, r) {
            return this.on(t, null, e, r)
        },
        unbind: function(t, e) {
            return this.off(t, null, e)
        },
        delegate: function(t, e, r, i) {
            return this.on(e, t, r, i)
        },
        undelegate: function(t, e, r) {
            return 1 === arguments.length ? this.off(t, "**") : this.off(e, t || "**", r)
        }
    }),
    mt.proxy = function(t, e) {
        var r, i, n;
        if ("string" == typeof e && (r = t[e],
        e = t,
        t = r),
        ct(t))
            return i = et.call(arguments, 2),
            (n = function() {
                return t.apply(e || this, i.concat(et.call(arguments)))
            }
            ).guid = t.guid = t.guid || mt.guid++,
            n
    }
    ,
    mt.holdReady = function(t) {
        t ? mt.readyWait++ : mt.ready(!0)
    }
    ,
    mt.isArray = Array.isArray,
    mt.parseJSON = JSON.parse,
    mt.nodeName = s,
    mt.isFunction = ct,
    mt.isWindow = ft,
    mt.camelCase = u,
    mt.type = i,
    mt.now = Date.now,
    mt.isNumeric = function(t) {
        var e = mt.type(t);
        return ("number" === e || "string" === e) && !isNaN(t - parseFloat(t))
    }
    ,
    "function" == typeof define && define.amd && define("jquery", [], (function() {
        return mt
    }
    ));
    var Ze = t.jQuery
      , Ke = t.$;
    return mt.noConflict = function(e) {
        return t.$ === mt && (t.$ = Ke),
        e && t.jQuery === mt && (t.jQuery = Ze),
        mt
    }
    ,
    e || (t.jQuery = t.$ = mt),
    mt
}
)),
function($) {
    $.keyNav = function() {
        $.keyNav.watchKeys(),
        $(":input").focus((function() {
            $(window).unbind("keydown", $.keyNav.keyPress)
        }
        )),
        $(":input").blur((function() {
            $(window).keydown($.keyNav.keyPress)
        }
        ))
    }
    ,
    $.keyNav.watchKeys = function() {
        $(document).keydown($.keyNav.keyPress)
    }
    ,
    $.keyNav.unwatchKeys = function() {
        $(document).unbind("keydown", $.keyNav.keyPress)
    }
    ,
    $.keyNav.keys = {
        "?": 0,
        backspace: 8,
        tab: 9,
        enter: 13,
        shift: 16,
        ctrl: 17,
        alt: 18,
        pause_break: 19,
        caps_lock: 20,
        escape: 27,
        page_up: 33,
        page_down: 34,
        end: 35,
        home: 36,
        left_arrow: 37,
        up_arrow: 38,
        right_arrow: 39,
        down_arrow: 40,
        insert: 45,
        delete: 46,
        0: 48,
        1: 49,
        2: 50,
        3: 51,
        4: 52,
        5: 53,
        6: 54,
        7: 55,
        8: 56,
        9: 57,
        a: 65,
        b: 66,
        c: 67,
        d: 68,
        e: 69,
        f: 70,
        g: 71,
        h: 72,
        i: 73,
        j: 74,
        k: 75,
        l: 76,
        m: 77,
        n: 78,
        o: 79,
        p: 80,
        q: 81,
        r: 82,
        s: 83,
        t: 84,
        u: 85,
        v: 86,
        w: 87,
        x: 88,
        y: 89,
        z: 90,
        left_window_key: 91,
        right_window_key: 92,
        select_key: 93,
        numpad_0: 96,
        numpad_1: 97,
        numpad_2: 98,
        numpad_3: 99,
        "numpad 4": 100,
        numpad_5: 101,
        numpad_6: 102,
        numpad_7: 103,
        numpad_8: 104,
        numpad_9: 105,
        multiply: 106,
        add: 107,
        subtract: 109,
        "decimal point": 110,
        divide: 111,
        f1: 112,
        f2: 113,
        f3: 114,
        f4: 115,
        f5: 116,
        f6: 117,
        f7: 118,
        f8: 119,
        f9: 120,
        f10: 121,
        f11: 122,
        f12: 123,
        num_lock: 144,
        scroll_lock: 145,
        semi_colon: 186,
        ";": 186,
        "=": 187,
        equal_sign: 187,
        comma: 188,
        ",": 188,
        dash: 189,
        ".": 190,
        period: 190,
        forward_slash: 191,
        "/": 191,
        grave_accent: 192,
        open_bracket: 219,
        back_slash: 220,
        "\\": 220,
        close_braket: 221,
        single_quote: 222
    },
    $.keyNav.watchedCodes = {},
    $.keyNav.tieredCodes = {},
    $.keyNav.keyPress = function(t) {
        if (null != $.keyNav.watchedCodes[t.keyCode]) {
            var e = $.keyNav.watchedCodes[t.keyCode];
            return $.each(e, (function() {
                this.func.call(this.scope)
            }
            )),
            !1
        }
        return !0
    }
    ,
    $.fn.whenPressed = function(t, e) {
        $.keyNav.assignAction($.keyNav.parseKey(t), e, this)
    }
    ,
    $.whenPressed = function(t, e) {
        $.keyNav.assignAction($.keyNav.parseKey(t), e, document)
    }
    ,
    $.keyNav.parseKey = function(t) {
        return /\d+/.test(t) || (t = $.keyNav.keys[t.toLowerCase().replace(/\s/g, "_")]),
        null != t && t
    }
    ,
    $.keyNav.isLetterKey = function(t) {
        return t >= 65 && t <= 90
    }
    ,
    $.keyNav.isNumberKey = function(t) {
        return t >= 48 && t <= 57 || t >= 96 && t <= 105
    }
    ,
    $.keyNav.assignAction = function(t, e, r) {
        null == $.keyNav.watchedCodes[t] ? $.keyNav.watchedCodes[t] = [{
            func: e,
            scope: r
        }] : $.keyNav.watchedCodes[t] = $.keyNav.watchedCodes[t].push({
            func: e,
            scope: r
        })
    }
    ,
    $.fn.navigateTo = function() {
        this.attr("href") && (window.location = this.attr("href"))
    }
    ,
    $.fn.or = function(t) {
        return this.length > 0 ? $(this) : this.prevObject.find(t)
    }
    ,
    $.fn.scrollTo = function() {
        var t = this.offset().top
          , e = $("html,body")[0].scrollTop + window.innerHeight;
        t + this.outerHeight() > e ? window.scrollBy(0, t + this.outerHeight() - e) : t < $("html,body")[0].scrollTop && ($("html,body")[0].scrollTop = t)
    }
}(jQuery),
function(t) {
    function e(t) {
        var e = t.length
          , r = $.type(t);
        return "function" !== r && !$.isWindow(t) && (!(1 !== t.nodeType || !e) || ("array" === r || 0 === e || "number" == typeof e && e > 0 && e - 1 in t))
    }
    if (!t.jQuery) {
        var $ = function(t, e) {
            return new $.fn.init(t,e)
        };
        $.isWindow = function(t) {
            return null != t && t == t.window
        }
        ,
        $.type = function(t) {
            return null == t ? t + "" : "object" == typeof t || "function" == typeof t ? i[s.call(t)] || "object" : typeof t
        }
        ,
        $.isArray = Array.isArray || function(t) {
            return "array" === $.type(t)
        }
        ,
        $.isPlainObject = function(t) {
            var e;
            if (!t || "object" !== $.type(t) || t.nodeType || $.isWindow(t))
                return !1;
            try {
                if (t.constructor && !n.call(t, "constructor") && !n.call(t.constructor.prototype, "isPrototypeOf"))
                    return !1
            } catch (t) {
                return !1
            }
            for (e in t)
                ;
            return void 0 === e || n.call(t, e)
        }
        ,
        $.each = function(t, r, i) {
            var n, s = 0, a = t.length, o = e(t);
            if (i) {
                if (o)
                    for (; a > s && !1 !== (n = r.apply(t[s], i)); s++)
                        ;
                else
                    for (s in t)
                        if (!1 === (n = r.apply(t[s], i)))
                            break
            } else if (o)
                for (; a > s && !1 !== (n = r.call(t[s], s, t[s])); s++)
                    ;
            else
                for (s in t)
                    if (!1 === (n = r.call(t[s], s, t[s])))
                        break;
            return t
        }
        ,
        $.data = function(t, e, i) {
            if (void 0 === i) {
                var n, s = (n = t[$.expando]) && r[n];
                if (void 0 === e)
                    return s;
                if (s && e in s)
                    return s[e]
            } else if (void 0 !== e) {
                var n = t[$.expando] || (t[$.expando] = ++$.uuid);
                return r[n] = r[n] || {},
                r[n][e] = i,
                i
            }
        }
        ,
        $.removeData = function(t, e) {
            var i = t[$.expando]
              , n = i && r[i];
            n && $.each(e, (function(t, e) {
                delete n[e]
            }
            ))
        }
        ,
        $.extend = function(t) {
            var e, r, i, n, s, a, o = t || {}, l = 1, h = arguments.length, p = !1;
            for ("boolean" == typeof o && (p = o,
            o = arguments[l] || {},
            l++),
            "object" != typeof o && "function" !== $.type(o) && (o = {}),
            l === h && (o = this,
            l--); h > l; l++)
                if (null != (s = arguments[l]))
                    for (n in s)
                        e = o[n],
                        o !== (i = s[n]) && (p && i && ($.isPlainObject(i) || (r = $.isArray(i))) ? (r ? (r = !1,
                        a = e && $.isArray(e) ? e : []) : a = e && $.isPlainObject(e) ? e : {},
                        o[n] = $.extend(p, a, i)) : void 0 !== i && (o[n] = i));
            return o
        }
        ,
        $.queue = function(t, r, i) {
            function n(t, r) {
                var i = r || [];
                return null != t && (e(Object(t)) ? function(t, e) {
                    for (var r = +e.length, i = 0, n = t.length; r > i; )
                        t[n++] = e[i++];
                    if (r != r)
                        for (; void 0 !== e[i]; )
                            t[n++] = e[i++];
                    t.length = n
                }(i, "string" == typeof t ? [t] : t) : [].push.call(i, t)),
                i
            }
            if (t) {
                r = (r || "fx") + "queue";
                var s = $.data(t, r);
                return i ? (!s || $.isArray(i) ? s = $.data(t, r, n(i)) : s.push(i),
                s) : s || []
            }
        }
        ,
        $.dequeue = function(t, e) {
            $.each(t.nodeType ? [t] : t, (function(t, r) {
                e = e || "fx";
                var i = $.queue(r, e)
                  , n = i.shift();
                "inprogress" === n && (n = i.shift()),
                n && ("fx" === e && i.unshift("inprogress"),
                n.call(r, (function() {
                    $.dequeue(r, e)
                }
                )))
            }
            ))
        }
        ,
        $.fn = $.prototype = {
            init: function(t) {
                if (t.nodeType)
                    return this[0] = t,
                    this;
                throw new Error("Not a DOM node.")
            },
            offset: function() {
                var e = this[0].getBoundingClientRect ? this[0].getBoundingClientRect() : {
                    top: 0,
                    left: 0
                };
                return {
                    top: e.top + (t.pageYOffset || document.scrollTop || 0) - (document.clientTop || 0),
                    left: e.left + (t.pageXOffset || document.scrollLeft || 0) - (document.clientLeft || 0)
                }
            },
            position: function() {
                function t() {
                    for (var t = this.offsetParent || document; t && "html" === !t.nodeType.toLowerCase && "static" === t.style.position; )
                        t = t.offsetParent;
                    return t || document
                }
                var e = this[0]
                  , t = t.apply(e)
                  , r = this.offset()
                  , i = /^(?:body|html)$/i.test(t.nodeName) ? {
                    top: 0,
                    left: 0
                } : $(t).offset();
                return r.top -= parseFloat(e.style.marginTop) || 0,
                r.left -= parseFloat(e.style.marginLeft) || 0,
                t.style && (i.top += parseFloat(t.style.borderTopWidth) || 0,
                i.left += parseFloat(t.style.borderLeftWidth) || 0),
                {
                    top: r.top - i.top,
                    left: r.left - i.left
                }
            }
        };
        var r = {};
        $.expando = "velocity" + (new Date).getTime(),
        $.uuid = 0;
        for (var i = {}, n = i.hasOwnProperty, s = i.toString, a = "Boolean Number String Function Array Date RegExp Object Error".split(" "), o = 0; o < a.length; o++)
            i["[object " + a[o] + "]"] = a[o].toLowerCase();
        $.fn.init.prototype = $.fn,
        t.Velocity = {
            Utilities: $
        }
    }
}(window),
function(t) {
    "object" == typeof module && "object" == typeof module.exports ? module.exports = t() : "function" == typeof define && define.amd ? define(t) : t()
}((function() {
    return function(t, e, r, i) {
        function n(t) {
            for (var e = -1, r = t ? t.length : 0, i = []; ++e < r; ) {
                var n = t[e];
                n && i.push(n)
            }
            return i
        }
        function s(t) {
            return d.isWrapped(t) ? t = [].slice.call(t) : d.isNode(t) && (t = [t]),
            t
        }
        function a(t) {
            var e = $.data(t, "velocity");
            return null === e ? i : e
        }
        function o(t) {
            return function(e) {
                return Math.round(e * t) * (1 / t)
            }
        }
        function l(t, r, i, n) {
            function s(t, e) {
                return 1 - 3 * e + 3 * t
            }
            function a(t, e) {
                return 3 * e - 6 * t
            }
            function o(t) {
                return 3 * t
            }
            function l(t, e, r) {
                return ((s(e, r) * t + a(e, r)) * t + o(e)) * t
            }
            function h(t, e, r) {
                return 3 * s(e, r) * t * t + 2 * a(e, r) * t + o(e)
            }
            function p(e, r) {
                for (var n = 0; m > n; ++n) {
                    var s = h(r, t, i), a;
                    if (0 === s)
                        return r;
                    r -= (l(r, t, i) - e) / s
                }
                return r
            }
            function c() {
                for (var e = 0; b > e; ++e)
                    E[e] = l(e * x, t, i)
            }
            function f(e, r, n) {
                var s, a, o = 0;
                do {
                    (s = l(a = r + (n - r) / 2, t, i) - e) > 0 ? n = a : r = a
                } while (Math.abs(s) > y && ++o < v);
                return a
            }
            function u(e) {
                for (var r = 0, n = 1, s = b - 1; n != s && E[n] <= e; ++n)
                    r += x;
                --n;
                var a, o = r + (e - E[n]) / (E[n + 1] - E[n]) * x, l = h(o, t, i);
                return l >= g ? p(e, o) : 0 == l ? o : f(e, r, r + x)
            }
            function d() {
                C = !0,
                (t != r || i != n) && c()
            }
            var m = 4
              , g = .001
              , y = 1e-7
              , v = 10
              , b = 11
              , x = 1 / (b - 1)
              , S = "Float32Array"in e;
            if (4 !== arguments.length)
                return !1;
            for (var P = 0; 4 > P; ++P)
                if ("number" != typeof arguments[P] || isNaN(arguments[P]) || !isFinite(arguments[P]))
                    return !1;
            t = Math.min(t, 1),
            i = Math.min(i, 1),
            t = Math.max(t, 0),
            i = Math.max(i, 0);
            var E = S ? new Float32Array(b) : new Array(b)
              , C = !1
              , T = function(e) {
                return C || d(),
                t === r && i === n ? e : 0 === e ? 0 : 1 === e ? 1 : l(u(e), r, n)
            };
            T.getControlPoints = function() {
                return [{
                    x: t,
                    y: r
                }, {
                    x: i,
                    y: n
                }]
            }
            ;
            var w = "generateBezier(" + [t, r, i, n] + ")";
            return T.toString = function() {
                return w
            }
            ,
            T
        }
        function h(t, e) {
            var r = t;
            return d.isString(t) ? v.Easings[t] || (r = !1) : r = d.isArray(t) && 1 === t.length ? o.apply(null, t) : d.isArray(t) && 2 === t.length ? b.apply(null, t.concat([e])) : !(!d.isArray(t) || 4 !== t.length) && l.apply(null, t),
            !1 === r && (r = v.Easings[v.defaults.easing] ? v.defaults.easing : y),
            r
        }
        function p(t) {
            if (t)
                for (var e = (new Date).getTime(), r = 0, n = v.State.calls.length; n > r; r++)
                    if (v.State.calls[r]) {
                        var s = v.State.calls[r]
                          , o = s[0]
                          , l = s[2]
                          , h = s[3]
                          , f = !!h;
                        h || (h = v.State.calls[r][3] = e - 16);
                        for (var u = Math.min((e - h) / l.duration, 1), m = 0, g = o.length; g > m; m++) {
                            var y = o[m]
                              , b = y.element;
                            if (a(b)) {
                                var S = !1;
                                if (l.display !== i && null !== l.display && "none" !== l.display) {
                                    if ("flex" === l.display) {
                                        var E = ["-webkit-box", "-moz-box", "-ms-flexbox", "-webkit-flex"];
                                        $.each(E, (function(t, e) {
                                            x.setPropertyValue(b, "display", e)
                                        }
                                        ))
                                    }
                                    x.setPropertyValue(b, "display", l.display)
                                }
                                for (var C in l.visibility !== i && "hidden" !== l.visibility && x.setPropertyValue(b, "visibility", l.visibility),
                                y)
                                    if ("element" !== C) {
                                        var T = y[C], w, A = d.isString(T.easing) ? v.Easings[T.easing] : T.easing;
                                        if (1 === u)
                                            w = T.endValue;
                                        else if (w = T.startValue + (T.endValue - T.startValue) * A(u),
                                        !f && w === T.currentValue)
                                            continue;
                                        if (T.currentValue = w,
                                        x.Hooks.registered[C]) {
                                            var k = x.Hooks.getRoot(C)
                                              , _ = a(b).rootPropertyValueCache[k];
                                            _ && (T.rootPropertyValue = _)
                                        }
                                        var D = x.setPropertyValue(b, C, T.currentValue + (0 === parseFloat(w) ? "" : T.unitType), T.rootPropertyValue, T.scrollData);
                                        x.Hooks.registered[C] && (a(b).rootPropertyValueCache[k] = x.Normalizations.registered[k] ? x.Normalizations.registered[k]("extract", null, D[1]) : D[1]),
                                        "transform" === D[0] && (S = !0)
                                    }
                                l.mobileHA && a(b).transformCache.translate3d === i && (a(b).transformCache.translate3d = "(0px, 0px, 0px)",
                                S = !0),
                                S && x.flushTransformCache(b)
                            }
                        }
                        l.display !== i && "none" !== l.display && (v.State.calls[r][2].display = !1),
                        l.visibility !== i && "hidden" !== l.visibility && (v.State.calls[r][2].visibility = !1),
                        l.progress && l.progress.call(s[1], s[1], u, Math.max(0, h + l.duration - e), h),
                        1 === u && c(r)
                    }
            v.State.isTicking && P(p)
        }
        function c(t, e) {
            if (!v.State.calls[t])
                return !1;
            for (var r = v.State.calls[t][0], n = v.State.calls[t][1], s = v.State.calls[t][2], o = v.State.calls[t][4], l = !1, h = 0, p = r.length; p > h; h++) {
                var c = r[h].element;
                if (e || s.loop || ("none" === s.display && x.setPropertyValue(c, "display", s.display),
                "hidden" === s.visibility && x.setPropertyValue(c, "visibility", s.visibility)),
                !0 !== s.loop && ($.queue(c)[1] === i || !/\.velocityQueueEntryFlag/i.test($.queue(c)[1])) && a(c)) {
                    a(c).isAnimating = !1,
                    a(c).rootPropertyValueCache = {};
                    var f = !1;
                    $.each(x.Lists.transforms3D, (function(t, e) {
                        var r = /^scale/.test(e) ? 1 : 0
                          , n = a(c).transformCache[e];
                        a(c).transformCache[e] !== i && new RegExp("^\\(" + r + "[^.]").test(n) && (f = !0,
                        delete a(c).transformCache[e])
                    }
                    )),
                    s.mobileHA && (f = !0,
                    delete a(c).transformCache.translate3d),
                    f && x.flushTransformCache(c),
                    x.Values.removeClass(c, "velocity-animating")
                }
                if (!e && s.complete && !s.loop && h === p - 1)
                    try {
                        s.complete.call(n, n)
                    } catch (t) {
                        setTimeout((function() {
                            throw t
                        }
                        ), 1)
                    }
                o && !0 !== s.loop && o(n),
                !0 !== s.loop || e || ($.each(a(c).tweensContainer, (function(t, e) {
                    /^rotate/.test(t) && 360 === parseFloat(e.endValue) && (e.endValue = 0,
                    e.startValue = 360)
                }
                )),
                v(c, "reverse", {
                    loop: !0,
                    delay: s.delay
                })),
                !1 !== s.queue && $.dequeue(c, s.queue)
            }
            v.State.calls[t] = !1;
            for (var u = 0, d = v.State.calls.length; d > u; u++)
                if (!1 !== v.State.calls[u]) {
                    l = !0;
                    break
                }
            !1 === l && (v.State.isTicking = !1,
            delete v.State.calls,
            v.State.calls = [])
        }
        var f = function() {
            if (r.documentMode)
                return r.documentMode;
            for (var t = 7; t > 4; t--) {
                var e = r.createElement("div");
                if (e.innerHTML = "\x3c!--[if IE " + t + "]><span></span><![endif]--\x3e",
                e.getElementsByTagName("span").length)
                    return e = null,
                    t
            }
            return i
        }(), u = function() {
            var t = 0;
            return e.webkitRequestAnimationFrame || e.mozRequestAnimationFrame || function(e) {
                var r = (new Date).getTime(), i;
                return i = Math.max(0, 16 - (r - t)),
                t = r + i,
                setTimeout((function() {
                    e(r + i)
                }
                ), i)
            }
        }(), d = {
            isString: function(t) {
                return "string" == typeof t
            },
            isArray: Array.isArray || function(t) {
                return "[object Array]" === Object.prototype.toString.call(t)
            }
            ,
            isFunction: function(t) {
                return "[object Function]" === Object.prototype.toString.call(t)
            },
            isNode: function(t) {
                return t && t.nodeType
            },
            isNodeList: function(t) {
                return "object" == typeof t && /^\[object (HTMLCollection|NodeList|Object)\]$/.test(Object.prototype.toString.call(t)) && t.length !== i && (0 === t.length || "object" == typeof t[0] && t[0].nodeType > 0)
            },
            isWrapped: function(t) {
                return t && (t.jquery || e.Zepto && e.Zepto.zepto.isZ(t))
            },
            isSVG: function(t) {
                return e.SVGElement && t instanceof e.SVGElement
            },
            isEmptyObject: function(t) {
                for (var e in t)
                    return !1;
                return !0
            }
        }, $, m = !1;
        if (t.fn && t.fn.jquery ? ($ = t,
        m = !0) : $ = e.Velocity.Utilities,
        8 >= f && !m)
            throw new Error("Velocity: IE8 and below require jQuery to be loaded before Velocity.");
        if (!(7 >= f)) {
            var g = 400
              , y = "swing"
              , v = {
                State: {
                    isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
                    isAndroid: /Android/i.test(navigator.userAgent),
                    isGingerbread: /Android 2\.3\.[3-7]/i.test(navigator.userAgent),
                    isChrome: e.chrome,
                    isFirefox: /Firefox/i.test(navigator.userAgent),
                    prefixElement: r.createElement("div"),
                    prefixMatches: {},
                    scrollAnchor: null,
                    scrollPropertyLeft: null,
                    scrollPropertyTop: null,
                    isTicking: !1,
                    calls: []
                },
                CSS: {},
                Utilities: $,
                Redirects: {},
                Easings: {},
                Promise: e.Promise,
                defaults: {
                    queue: "",
                    duration: g,
                    easing: y,
                    begin: i,
                    complete: i,
                    progress: i,
                    display: i,
                    visibility: i,
                    loop: !1,
                    delay: !1,
                    mobileHA: !0,
                    _cacheValues: !0
                },
                init: function(t) {
                    $.data(t, "velocity", {
                        isSVG: d.isSVG(t),
                        isAnimating: !1,
                        computedStyle: null,
                        tweensContainer: null,
                        rootPropertyValueCache: {},
                        transformCache: {}
                    })
                },
                hook: null,
                mock: !1,
                version: {
                    major: 1,
                    minor: 1,
                    patch: 0
                },
                debug: !1
            };
            e.pageYOffset !== i ? (v.State.scrollAnchor = e,
            v.State.scrollPropertyLeft = "pageXOffset",
            v.State.scrollPropertyTop = "pageYOffset") : (v.State.scrollAnchor = r.documentElement || r.body.parentNode || r.body,
            v.State.scrollPropertyLeft = "scrollLeft",
            v.State.scrollPropertyTop = "scrollTop");
            var b = function() {
                function t(t) {
                    return -t.tension * t.x - t.friction * t.v
                }
                function e(e, r, i) {
                    var n = {
                        x: e.x + i.dx * r,
                        v: e.v + i.dv * r,
                        tension: e.tension,
                        friction: e.friction
                    };
                    return {
                        dx: n.v,
                        dv: t(n)
                    }
                }
                function r(r, i) {
                    var n = {
                        dx: r.v,
                        dv: t(r)
                    }
                      , s = e(r, .5 * i, n)
                      , a = e(r, .5 * i, s)
                      , o = e(r, i, a)
                      , l = 1 / 6 * (n.dx + 2 * (s.dx + a.dx) + o.dx)
                      , h = 1 / 6 * (n.dv + 2 * (s.dv + a.dv) + o.dv);
                    return r.x = r.x + l * i,
                    r.v = r.v + h * i,
                    r
                }
                return function t(e, i, n) {
                    var s = {
                        x: -1,
                        v: 0,
                        tension: null,
                        friction: null
                    }, a = [0], o = 0, l = 1e-4, h = .016, p, c, f;
                    for (e = parseFloat(e) || 500,
                    i = parseFloat(i) || 20,
                    n = n || null,
                    s.tension = e,
                    s.friction = i,
                    (p = null !== n) ? c = (o = t(e, i)) / n * h : c = h; f = r(f || s, c),
                    a.push(1 + f.x),
                    o += 16,
                    Math.abs(f.x) > l && Math.abs(f.v) > l; )
                        ;
                    return p ? function(t) {
                        return a[t * (a.length - 1) | 0]
                    }
                    : o
                }
            }();
            v.Easings = {
                linear: function(t) {
                    return t
                },
                swing: function(t) {
                    return .5 - Math.cos(t * Math.PI) / 2
                },
                spring: function(t) {
                    return 1 - Math.cos(4.5 * t * Math.PI) * Math.exp(6 * -t)
                }
            },
            $.each([["ease", [.25, .1, .25, 1]], ["ease-in", [.42, 0, 1, 1]], ["ease-out", [0, 0, .58, 1]], ["ease-in-out", [.42, 0, .58, 1]], ["easeInSine", [.47, 0, .745, .715]], ["easeOutSine", [.39, .575, .565, 1]], ["easeInOutSine", [.445, .05, .55, .95]], ["easeInQuad", [.55, .085, .68, .53]], ["easeOutQuad", [.25, .46, .45, .94]], ["easeInOutQuad", [.455, .03, .515, .955]], ["easeInCubic", [.55, .055, .675, .19]], ["easeOutCubic", [.215, .61, .355, 1]], ["easeInOutCubic", [.645, .045, .355, 1]], ["easeInQuart", [.895, .03, .685, .22]], ["easeOutQuart", [.165, .84, .44, 1]], ["easeInOutQuart", [.77, 0, .175, 1]], ["easeInQuint", [.755, .05, .855, .06]], ["easeOutQuint", [.23, 1, .32, 1]], ["easeInOutQuint", [.86, 0, .07, 1]], ["easeInExpo", [.95, .05, .795, .035]], ["easeOutExpo", [.19, 1, .22, 1]], ["easeInOutExpo", [1, 0, 0, 1]], ["easeInCirc", [.6, .04, .98, .335]], ["easeOutCirc", [.075, .82, .165, 1]], ["easeInOutCirc", [.785, .135, .15, .86]]], (function(t, e) {
                v.Easings[e[0]] = l.apply(null, e[1])
            }
            ));
            var x = v.CSS = {
                RegEx: {
                    isHex: /^#([A-f\d]{3}){1,2}$/i,
                    valueUnwrap: /^[A-z]+\((.*)\)$/i,
                    wrappedValueAlreadyExtracted: /[0-9.]+ [0-9.]+ [0-9.]+( [0-9.]+)?/,
                    valueSplit: /([A-z]+\(.+\))|(([A-z0-9#-.]+?)(?=\s|$))/gi
                },
                Lists: {
                    colors: ["fill", "stroke", "stopColor", "color", "backgroundColor", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor", "outlineColor"],
                    transformsBase: ["translateX", "translateY", "scale", "scaleX", "scaleY", "skewX", "skewY", "rotateZ"],
                    transforms3D: ["transformPerspective", "translateZ", "scaleZ", "rotateX", "rotateY"]
                },
                Hooks: {
                    templates: {
                        textShadow: ["Color X Y Blur", "black 0px 0px 0px"],
                        boxShadow: ["Color X Y Blur Spread", "black 0px 0px 0px 0px"],
                        clip: ["Top Right Bottom Left", "0px 0px 0px 0px"],
                        backgroundPosition: ["X Y", "0% 0%"],
                        transformOrigin: ["X Y Z", "50% 50% 0px"],
                        perspectiveOrigin: ["X Y", "50% 50%"]
                    },
                    registered: {},
                    register: function() {
                        for (var t = 0; t < x.Lists.colors.length; t++) {
                            var e = "color" === x.Lists.colors[t] ? "0 0 0 1" : "255 255 255 1";
                            x.Hooks.templates[x.Lists.colors[t]] = ["Red Green Blue Alpha", e]
                        }
                        var r, i, n;
                        if (f)
                            for (r in x.Hooks.templates) {
                                n = (i = x.Hooks.templates[r])[0].split(" ");
                                var s = i[1].match(x.RegEx.valueSplit);
                                "Color" === n[0] && (n.push(n.shift()),
                                s.push(s.shift()),
                                x.Hooks.templates[r] = [n.join(" "), s.join(" ")])
                            }
                        for (r in x.Hooks.templates)
                            for (var t in n = (i = x.Hooks.templates[r])[0].split(" ")) {
                                var a = r + n[t]
                                  , o = t;
                                x.Hooks.registered[a] = [r, o]
                            }
                    },
                    getRoot: function(t) {
                        var e = x.Hooks.registered[t];
                        return e ? e[0] : t
                    },
                    cleanRootPropertyValue: function(t, e) {
                        return x.RegEx.valueUnwrap.test(e) && (e = e.match(x.RegEx.valueUnwrap)[1]),
                        x.Values.isCSSNullValue(e) && (e = x.Hooks.templates[t][1]),
                        e
                    },
                    extractValue: function(t, e) {
                        var r = x.Hooks.registered[t];
                        if (r) {
                            var i = r[0]
                              , n = r[1];
                            return (e = x.Hooks.cleanRootPropertyValue(i, e)).toString().match(x.RegEx.valueSplit)[n]
                        }
                        return e
                    },
                    injectValue: function(t, e, r) {
                        var i = x.Hooks.registered[t];
                        if (i) {
                            var n = i[0], s = i[1], a, o;
                            return (a = (r = x.Hooks.cleanRootPropertyValue(n, r)).toString().match(x.RegEx.valueSplit))[s] = e,
                            o = a.join(" ")
                        }
                        return r
                    }
                },
                Normalizations: {
                    registered: {
                        clip: function(t, e, r) {
                            switch (t) {
                            case "name":
                                return "clip";
                            case "extract":
                                var i;
                                return x.RegEx.wrappedValueAlreadyExtracted.test(r) ? i = r : i = (i = r.toString().match(x.RegEx.valueUnwrap)) ? i[1].replace(/,(\s+)?/g, " ") : r,
                                i;
                            case "inject":
                                return "rect(" + r + ")"
                            }
                        },
                        blur: function(t, e, r) {
                            switch (t) {
                            case "name":
                                return "-webkit-filter";
                            case "extract":
                                var i = parseFloat(r);
                                if (!i && 0 !== i) {
                                    var n = r.toString().match(/blur\(([0-9]+[A-z]+)\)/i);
                                    i = n ? n[1] : 0
                                }
                                return i;
                            case "inject":
                                return parseFloat(r) ? "blur(" + r + ")" : "none"
                            }
                        },
                        opacity: function(t, e, r) {
                            if (8 >= f)
                                switch (t) {
                                case "name":
                                    return "filter";
                                case "extract":
                                    var i = r.toString().match(/alpha\(opacity=(.*)\)/i);
                                    return r = i ? i[1] / 100 : 1;
                                case "inject":
                                    return e.style.zoom = 1,
                                    parseFloat(r) >= 1 ? "" : "alpha(opacity=" + parseInt(100 * parseFloat(r), 10) + ")"
                                }
                            else
                                switch (t) {
                                case "name":
                                    return "opacity";
                                case "extract":
                                    return r;
                                case "inject":
                                    return r
                                }
                        }
                    },
                    register: function() {
                        9 >= f || v.State.isGingerbread || (x.Lists.transformsBase = x.Lists.transformsBase.concat(x.Lists.transforms3D));
                        for (var t = 0; t < x.Lists.transformsBase.length; t++)
                            !function() {
                                var e = x.Lists.transformsBase[t];
                                x.Normalizations.registered[e] = function(t, r, n) {
                                    switch (t) {
                                    case "name":
                                        return "transform";
                                    case "extract":
                                        return a(r) === i || a(r).transformCache[e] === i ? /^scale/i.test(e) ? 1 : 0 : a(r).transformCache[e].replace(/[()]/g, "");
                                    case "inject":
                                        var s = !1;
                                        switch (e.substr(0, e.length - 1)) {
                                        case "translate":
                                            s = !/(%|px|em|rem|vw|vh|\d)$/i.test(n);
                                            break;
                                        case "scal":
                                        case "scale":
                                            v.State.isAndroid && a(r).transformCache[e] === i && 1 > n && (n = 1),
                                            s = !/(\d)$/i.test(n);
                                            break;
                                        case "skew":
                                            s = !/(deg|\d)$/i.test(n);
                                            break;
                                        case "rotate":
                                            s = !/(deg|\d)$/i.test(n)
                                        }
                                        return s || (a(r).transformCache[e] = "(" + n + ")"),
                                        a(r).transformCache[e]
                                    }
                                }
                            }();
                        for (var t = 0; t < x.Lists.colors.length; t++)
                            !function() {
                                var e = x.Lists.colors[t];
                                x.Normalizations.registered[e] = function(t, r, n) {
                                    switch (t) {
                                    case "name":
                                        return e;
                                    case "extract":
                                        var s;
                                        if (x.RegEx.wrappedValueAlreadyExtracted.test(n))
                                            s = n;
                                        else {
                                            var a, o = {
                                                black: "rgb(0, 0, 0)",
                                                blue: "rgb(0, 0, 255)",
                                                gray: "rgb(128, 128, 128)",
                                                green: "rgb(0, 128, 0)",
                                                red: "rgb(255, 0, 0)",
                                                white: "rgb(255, 255, 255)"
                                            };
                                            /^[A-z]+$/i.test(n) ? a = o[n] !== i ? o[n] : o.black : x.RegEx.isHex.test(n) ? a = "rgb(" + x.Values.hexToRgb(n).join(" ") + ")" : /^rgba?\(/i.test(n) || (a = o.black),
                                            s = (a || n).toString().match(x.RegEx.valueUnwrap)[1].replace(/,(\s+)?/g, " ")
                                        }
                                        return 8 >= f || 3 !== s.split(" ").length || (s += " 1"),
                                        s;
                                    case "inject":
                                        return 8 >= f ? 4 === n.split(" ").length && (n = n.split(/\s+/).slice(0, 3).join(" ")) : 3 === n.split(" ").length && (n += " 1"),
                                        (8 >= f ? "rgb" : "rgba") + "(" + n.replace(/\s+/g, ",").replace(/\.(\d)+(?=,)/g, "") + ")"
                                    }
                                }
                            }()
                    }
                },
                Names: {
                    camelCase: function(t) {
                        return t.replace(/-(\w)/g, (function(t, e) {
                            return e.toUpperCase()
                        }
                        ))
                    },
                    SVGAttribute: function(t) {
                        var e = "width|height|x|y|cx|cy|r|rx|ry|x1|x2|y1|y2";
                        return (f || v.State.isAndroid && !v.State.isChrome) && (e += "|transform"),
                        new RegExp("^(" + e + ")$","i").test(t)
                    },
                    prefixCheck: function(t) {
                        if (v.State.prefixMatches[t])
                            return [v.State.prefixMatches[t], !0];
                        for (var e = ["", "Webkit", "Moz", "ms", "O"], r = 0, i = e.length; i > r; r++) {
                            var n;
                            if (n = 0 === r ? t : e[r] + t.replace(/^\w/, (function(t) {
                                return t.toUpperCase()
                            }
                            )),
                            d.isString(v.State.prefixElement.style[n]))
                                return v.State.prefixMatches[t] = n,
                                [n, !0]
                        }
                        return [t, !1]
                    }
                },
                Values: {
                    hexToRgb: function(t) {
                        var e = /^#?([a-f\d])([a-f\d])([a-f\d])$/i, r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, i;
                        return t = t.replace(e, (function(t, e, r, i) {
                            return e + e + r + r + i + i
                        }
                        )),
                        (i = r.exec(t)) ? [parseInt(i[1], 16), parseInt(i[2], 16), parseInt(i[3], 16)] : [0, 0, 0]
                    },
                    isCSSNullValue: function(t) {
                        return 0 == t || /^(none|auto|transparent|(rgba\(0, ?0, ?0, ?0\)))$/i.test(t)
                    },
                    getUnitType: function(t) {
                        return /^(rotate|skew)/i.test(t) ? "deg" : /(^(scale|scaleX|scaleY|scaleZ|alpha|flexGrow|flexHeight|zIndex|fontWeight)$)|((opacity|red|green|blue|alpha)$)/i.test(t) ? "" : "px"
                    },
                    getDisplayType: function(t) {
                        var e = t && t.tagName.toString().toLowerCase();
                        return /^(b|big|i|small|tt|abbr|acronym|cite|code|dfn|em|kbd|strong|samp|var|a|bdo|br|img|map|object|q|script|span|sub|sup|button|input|label|select|textarea)$/i.test(e) ? "inline" : /^(li)$/i.test(e) ? "list-item" : /^(tr)$/i.test(e) ? "table-row" : "block"
                    },
                    addClass: function(t, e) {
                        t.classList ? t.classList.add(e) : t.className += (t.className.length ? " " : "") + e
                    },
                    removeClass: function(t, e) {
                        t.classList ? t.classList.remove(e) : t.className = t.className.toString().replace(new RegExp("(^|\\s)" + e.split(" ").join("|") + "(\\s|$)","gi"), " ")
                    }
                },
                getPropertyValue: function(t, r, n, s) {
                    function o(t, r) {
                        function n() {
                            h && x.setPropertyValue(t, "display", "none")
                        }
                        var l = 0;
                        if (8 >= f)
                            l = $.css(t, r);
                        else {
                            var h = !1, p;
                            if (/^(width|height)$/.test(r) && 0 === x.getPropertyValue(t, "display") && (h = !0,
                            x.setPropertyValue(t, "display", x.Values.getDisplayType(t))),
                            !s) {
                                if ("height" === r && "border-box" !== x.getPropertyValue(t, "boxSizing").toString().toLowerCase()) {
                                    var c = t.offsetHeight - (parseFloat(x.getPropertyValue(t, "borderTopWidth")) || 0) - (parseFloat(x.getPropertyValue(t, "borderBottomWidth")) || 0) - (parseFloat(x.getPropertyValue(t, "paddingTop")) || 0) - (parseFloat(x.getPropertyValue(t, "paddingBottom")) || 0);
                                    return n(),
                                    c
                                }
                                if ("width" === r && "border-box" !== x.getPropertyValue(t, "boxSizing").toString().toLowerCase()) {
                                    var u = t.offsetWidth - (parseFloat(x.getPropertyValue(t, "borderLeftWidth")) || 0) - (parseFloat(x.getPropertyValue(t, "borderRightWidth")) || 0) - (parseFloat(x.getPropertyValue(t, "paddingLeft")) || 0) - (parseFloat(x.getPropertyValue(t, "paddingRight")) || 0);
                                    return n(),
                                    u
                                }
                            }
                            p = a(t) === i ? e.getComputedStyle(t, null) : a(t).computedStyle ? a(t).computedStyle : a(t).computedStyle = e.getComputedStyle(t, null),
                            (f || v.State.isFirefox) && "borderColor" === r && (r = "borderTopColor"),
                            ("" === (l = 9 === f && "filter" === r ? p.getPropertyValue(r) : p[r]) || null === l) && (l = t.style[r]),
                            n()
                        }
                        if ("auto" === l && /^(top|right|bottom|left)$/i.test(r)) {
                            var d = o(t, "position");
                            ("fixed" === d || "absolute" === d && /top|left/i.test(r)) && (l = $(t).position()[r] + "px")
                        }
                        return l
                    }
                    var l;
                    if (x.Hooks.registered[r]) {
                        var h = r
                          , p = x.Hooks.getRoot(h);
                        n === i && (n = x.getPropertyValue(t, x.Names.prefixCheck(p)[0])),
                        x.Normalizations.registered[p] && (n = x.Normalizations.registered[p]("extract", t, n)),
                        l = x.Hooks.extractValue(h, n)
                    } else if (x.Normalizations.registered[r]) {
                        var c, u;
                        "transform" !== (c = x.Normalizations.registered[r]("name", t)) && (u = o(t, x.Names.prefixCheck(c)[0]),
                        x.Values.isCSSNullValue(u) && x.Hooks.templates[r] && (u = x.Hooks.templates[r][1])),
                        l = x.Normalizations.registered[r]("extract", t, u)
                    }
                    return /^[\d-]/.test(l) || (l = a(t) && a(t).isSVG && x.Names.SVGAttribute(r) ? /^(height|width)$/i.test(r) ? t.getBBox()[r] : t.getAttribute(r) : o(t, x.Names.prefixCheck(r)[0])),
                    x.Values.isCSSNullValue(l) && (l = 0),
                    v.debug >= 2 && console.log("Get " + r + ": " + l),
                    l
                },
                setPropertyValue: function(t, r, i, n, s) {
                    var o = r;
                    if ("scroll" === r)
                        s.container ? s.container["scroll" + s.direction] = i : "Left" === s.direction ? e.scrollTo(i, s.alternateValue) : e.scrollTo(s.alternateValue, i);
                    else if (x.Normalizations.registered[r] && "transform" === x.Normalizations.registered[r]("name", t))
                        x.Normalizations.registered[r]("inject", t, i),
                        o = "transform",
                        i = a(t).transformCache[r];
                    else {
                        if (x.Hooks.registered[r]) {
                            var l = r
                              , h = x.Hooks.getRoot(r);
                            n = n || x.getPropertyValue(t, h),
                            i = x.Hooks.injectValue(l, i, n),
                            r = h
                        }
                        if (x.Normalizations.registered[r] && (i = x.Normalizations.registered[r]("inject", t, i),
                        r = x.Normalizations.registered[r]("name", t)),
                        o = x.Names.prefixCheck(r)[0],
                        8 >= f)
                            try {
                                t.style[o] = i
                            } catch (t) {
                                v.debug && console.log("Browser does not support [" + i + "] for [" + o + "]")
                            }
                        else
                            a(t) && a(t).isSVG && x.Names.SVGAttribute(r) ? t.setAttribute(r, i) : t.style[o] = i;
                        v.debug >= 2 && console.log("Set " + r + " (" + o + "): " + i)
                    }
                    return [o, i]
                },
                flushTransformCache: function(t) {
                    function e(e) {
                        return parseFloat(x.getPropertyValue(t, e))
                    }
                    var r = "";
                    if ((f || v.State.isAndroid && !v.State.isChrome) && a(t).isSVG) {
                        var i = {
                            translate: [e("translateX"), e("translateY")],
                            skewX: [e("skewX")],
                            skewY: [e("skewY")],
                            scale: 1 !== e("scale") ? [e("scale"), e("scale")] : [e("scaleX"), e("scaleY")],
                            rotate: [e("rotateZ"), 0, 0]
                        };
                        $.each(a(t).transformCache, (function(t) {
                            /^translate/i.test(t) ? t = "translate" : /^scale/i.test(t) ? t = "scale" : /^rotate/i.test(t) && (t = "rotate"),
                            i[t] && (r += t + "(" + i[t].join(" ") + ") ",
                            delete i[t])
                        }
                        ))
                    } else {
                        var n, s;
                        $.each(a(t).transformCache, (function(e) {
                            return n = a(t).transformCache[e],
                            "transformPerspective" === e ? (s = n,
                            !0) : (9 === f && "rotateZ" === e && (e = "rotate"),
                            void (r += e + n + " "))
                        }
                        )),
                        s && (r = "perspective" + s + " " + r)
                    }
                    x.setPropertyValue(t, "transform", r)
                }
            };
            x.Hooks.register(),
            x.Normalizations.register(),
            v.hook = function(t, e, r) {
                var n = i;
                return t = s(t),
                $.each(t, (function(t, s) {
                    if (a(s) === i && v.init(s),
                    r === i)
                        n === i && (n = v.CSS.getPropertyValue(s, e));
                    else {
                        var o = v.CSS.setPropertyValue(s, e, r);
                        "transform" === o[0] && v.CSS.flushTransformCache(s),
                        n = o
                    }
                }
                )),
                n
            }
            ;
            var S = function(t) {
                function o() {
                    return u ? k.promise || null : m
                }
                function l() {
                    function t(t) {
                        function f(t, e) {
                            var r = i
                              , n = i
                              , a = i;
                            return d.isArray(t) ? (r = t[0],
                            !d.isArray(t[1]) && /^[\d-]/.test(t[1]) || d.isFunction(t[1]) || x.RegEx.isHex.test(t[1]) ? a = t[1] : (d.isString(t[1]) && !x.RegEx.isHex.test(t[1]) || d.isArray(t[1])) && (n = e ? t[1] : h(t[1], o.duration),
                            t[2] !== i && (a = t[2]))) : r = t,
                            e || (n = n || o.easing),
                            d.isFunction(r) && (r = r.call(s, T, C)),
                            d.isFunction(a) && (a = a.call(s, T, C)),
                            [r || 0, n, a]
                        }
                        function u(t, e) {
                            var r, i;
                            return i = (e || "0").toString().toLowerCase().replace(/[%A-z]+$/, (function(t) {
                                return r = t,
                                ""
                            }
                            )),
                            r || (r = x.Values.getUnitType(t)),
                            [i, r]
                        }
                        function m() {
                            var t = {
                                myParent: s.parentNode || r.body,
                                position: x.getPropertyValue(s, "position"),
                                fontSize: x.getPropertyValue(s, "fontSize")
                            }
                              , i = t.position === R.lastPosition && t.myParent === R.lastParent
                              , n = t.fontSize === R.lastFontSize;
                            R.lastParent = t.myParent,
                            R.lastPosition = t.position,
                            R.lastFontSize = t.fontSize;
                            var o = 100
                              , l = {};
                            if (n && i)
                                l.emToPx = R.lastEmToPx,
                                l.percentToPxWidth = R.lastPercentToPxWidth,
                                l.percentToPxHeight = R.lastPercentToPxHeight;
                            else {
                                var h = a(s).isSVG ? r.createElementNS("http://www.w3.org/2000/svg", "rect") : r.createElement("div");
                                v.init(h),
                                t.myParent.appendChild(h),
                                $.each(["overflow", "overflowX", "overflowY"], (function(t, e) {
                                    v.CSS.setPropertyValue(h, e, "hidden")
                                }
                                )),
                                v.CSS.setPropertyValue(h, "position", t.position),
                                v.CSS.setPropertyValue(h, "fontSize", t.fontSize),
                                v.CSS.setPropertyValue(h, "boxSizing", "content-box"),
                                $.each(["minWidth", "maxWidth", "width", "minHeight", "maxHeight", "height"], (function(t, e) {
                                    v.CSS.setPropertyValue(h, e, o + "%")
                                }
                                )),
                                v.CSS.setPropertyValue(h, "paddingLeft", o + "em"),
                                l.percentToPxWidth = R.lastPercentToPxWidth = (parseFloat(x.getPropertyValue(h, "width", null, !0)) || 1) / o,
                                l.percentToPxHeight = R.lastPercentToPxHeight = (parseFloat(x.getPropertyValue(h, "height", null, !0)) || 1) / o,
                                l.emToPx = R.lastEmToPx = (parseFloat(x.getPropertyValue(h, "paddingLeft")) || 1) / o,
                                t.myParent.removeChild(h)
                            }
                            return null === R.remToPx && (R.remToPx = parseFloat(x.getPropertyValue(r.body, "fontSize")) || 16),
                            null === R.vwToPx && (R.vwToPx = parseFloat(e.innerWidth) / 100,
                            R.vhToPx = parseFloat(e.innerHeight) / 100),
                            l.remToPx = R.remToPx,
                            l.vwToPx = R.vwToPx,
                            l.vhToPx = R.vhToPx,
                            v.debug >= 1 && console.log("Unit ratios: " + JSON.stringify(l), s),
                            l
                        }
                        if (o.begin && 0 === T)
                            try {
                                o.begin.call(b, b)
                            } catch (t) {
                                setTimeout((function() {
                                    throw t
                                }
                                ), 1)
                            }
                        if ("scroll" === _) {
                            var g = /^x$/i.test(o.axis) ? "Left" : "Top", y = parseFloat(o.offset) || 0, S, w, A;
                            o.container ? d.isWrapped(o.container) || d.isNode(o.container) ? (o.container = o.container[0] || o.container,
                            A = (S = o.container["scroll" + g]) + $(s).position()[g.toLowerCase()] + y) : o.container = null : (S = v.State.scrollAnchor[v.State["scrollProperty" + g]],
                            w = v.State.scrollAnchor[v.State["scrollProperty" + ("Left" === g ? "Top" : "Left")]],
                            A = $(s).offset()[g.toLowerCase()] + y),
                            l = {
                                scroll: {
                                    rootPropertyValue: !1,
                                    startValue: S,
                                    currentValue: S,
                                    endValue: A,
                                    unitType: "",
                                    easing: o.easing,
                                    scrollData: {
                                        container: o.container,
                                        direction: g,
                                        alternateValue: w
                                    }
                                },
                                element: s
                            },
                            v.debug && console.log("tweensContainer (scroll): ", l.scroll, s)
                        } else if ("reverse" === _) {
                            if (!a(s).tweensContainer)
                                return void $.dequeue(s, o.queue);
                            "none" === a(s).opts.display && (a(s).opts.display = "auto"),
                            "hidden" === a(s).opts.visibility && (a(s).opts.visibility = "visible"),
                            a(s).opts.loop = !1,
                            a(s).opts.begin = null,
                            a(s).opts.complete = null,
                            E.easing || delete o.easing,
                            E.duration || delete o.duration,
                            o = $.extend({}, a(s).opts, o);
                            var D = $.extend(!0, {}, a(s).tweensContainer);
                            for (var M in D)
                                if ("element" !== M) {
                                    var F = D[M].startValue;
                                    D[M].startValue = D[M].currentValue = D[M].endValue,
                                    D[M].endValue = F,
                                    d.isEmptyObject(E) || (D[M].easing = o.easing),
                                    v.debug && console.log("reverse tweensContainer (" + M + "): " + JSON.stringify(D[M]), s)
                                }
                            l = D
                        } else if ("start" === _) {
                            var D;
                            for (var I in a(s).tweensContainer && !0 === a(s).isAnimating && (D = a(s).tweensContainer),
                            $.each(P, (function(t, e) {
                                if (RegExp("^" + x.Lists.colors.join("$|^") + "$").test(t)) {
                                    var r = f(e, !0)
                                      , n = r[0]
                                      , s = r[1]
                                      , a = r[2];
                                    if (x.RegEx.isHex.test(n)) {
                                        for (var o = ["Red", "Green", "Blue"], l = x.Values.hexToRgb(n), h = a ? x.Values.hexToRgb(a) : i, p = 0; p < o.length; p++) {
                                            var c = [l[p]];
                                            s && c.push(s),
                                            h !== i && c.push(h[p]),
                                            P[t + o[p]] = c
                                        }
                                        delete P[t]
                                    }
                                }
                            }
                            )),
                            P) {
                                var V = f(P[I])
                                  , L = V[0]
                                  , N = V[1]
                                  , O = V[2];
                                I = x.Names.camelCase(I);
                                var z = x.Hooks.getRoot(I)
                                  , G = !1;
                                if (a(s).isSVG || !1 !== x.Names.prefixCheck(z)[1] || x.Normalizations.registered[z] !== i) {
                                    (o.display !== i && null !== o.display && "none" !== o.display || o.visibility !== i && "hidden" !== o.visibility) && /opacity|filter/.test(I) && !O && 0 !== L && (O = 0),
                                    o._cacheValues && D && D[I] ? (O === i && (O = D[I].endValue + D[I].unitType),
                                    G = a(s).rootPropertyValueCache[z]) : x.Hooks.registered[I] ? O === i ? (G = x.getPropertyValue(s, z),
                                    O = x.getPropertyValue(s, I, G)) : G = x.Hooks.templates[z][1] : O === i && (O = x.getPropertyValue(s, I));
                                    var H, j, q, W = !1;
                                    if (O = (H = u(I, O))[0],
                                    q = H[1],
                                    L = (H = u(I, L))[0].replace(/^([+-\/*])=/, (function(t, e) {
                                        return W = e,
                                        ""
                                    }
                                    )),
                                    j = H[1],
                                    O = parseFloat(O) || 0,
                                    L = parseFloat(L) || 0,
                                    "%" === j && (/^(fontSize|lineHeight)$/.test(I) ? (L /= 100,
                                    j = "em") : /^scale/.test(I) ? (L /= 100,
                                    j = "") : /(Red|Green|Blue)$/i.test(I) && (L = L / 100 * 255,
                                    j = "")),
                                    /[\/*]/.test(W))
                                        j = q;
                                    else if (q !== j && 0 !== O)
                                        if (0 === L)
                                            j = q;
                                        else {
                                            c = c || m();
                                            var X = /margin|padding|left|right|width|text|word|letter/i.test(I) || /X$/.test(I) || "x" === I ? "x" : "y";
                                            switch (q) {
                                            case "%":
                                                O *= "x" === X ? c.percentToPxWidth : c.percentToPxHeight;
                                                break;
                                            case "px":
                                                break;
                                            default:
                                                O *= c[q + "ToPx"]
                                            }
                                            switch (j) {
                                            case "%":
                                                O *= 1 / ("x" === X ? c.percentToPxWidth : c.percentToPxHeight);
                                                break;
                                            case "px":
                                                break;
                                            default:
                                                O *= 1 / c[j + "ToPx"]
                                            }
                                        }
                                    switch (W) {
                                    case "+":
                                        L = O + L;
                                        break;
                                    case "-":
                                        L = O - L;
                                        break;
                                    case "*":
                                        L *= O;
                                        break;
                                    case "/":
                                        L = O / L
                                    }
                                    l[I] = {
                                        rootPropertyValue: G,
                                        startValue: O,
                                        currentValue: O,
                                        endValue: L,
                                        unitType: j,
                                        easing: N
                                    },
                                    v.debug && console.log("tweensContainer (" + I + "): " + JSON.stringify(l[I]), s)
                                } else
                                    v.debug && console.log("Skipping [" + z + "] due to a lack of browser support.")
                            }
                            l.element = s
                        }
                        l.element && (x.Values.addClass(s, "velocity-animating"),
                        B.push(l),
                        "" === o.queue && (a(s).tweensContainer = l,
                        a(s).opts = o),
                        a(s).isAnimating = !0,
                        T === C - 1 ? (v.State.calls.length > 1e4 && (v.State.calls = n(v.State.calls)),
                        v.State.calls.push([B, b, o, null, k.resolver]),
                        !1 === v.State.isTicking && (v.State.isTicking = !0,
                        p())) : T++)
                    }
                    var s = this, o = $.extend({}, v.defaults, E), l = {}, c;
                    switch (a(s) === i && v.init(s),
                    parseFloat(o.delay) && !1 !== o.queue && $.queue(s, o.queue, (function(t) {
                        v.velocityQueueEntryFlag = !0,
                        a(s).delayTimer = {
                            setTimeout: setTimeout(t, parseFloat(o.delay)),
                            next: t
                        }
                    }
                    )),
                    o.duration.toString().toLowerCase()) {
                    case "fast":
                        o.duration = 200;
                        break;
                    case "normal":
                        o.duration = g;
                        break;
                    case "slow":
                        o.duration = 600;
                        break;
                    default:
                        o.duration = parseFloat(o.duration) || 1
                    }
                    !1 !== v.mock && (!0 === v.mock ? o.duration = o.delay = 1 : (o.duration *= parseFloat(v.mock) || 1,
                    o.delay *= parseFloat(v.mock) || 1)),
                    o.easing = h(o.easing, o.duration),
                    o.begin && !d.isFunction(o.begin) && (o.begin = null),
                    o.progress && !d.isFunction(o.progress) && (o.progress = null),
                    o.complete && !d.isFunction(o.complete) && (o.complete = null),
                    o.display !== i && null !== o.display && (o.display = o.display.toString().toLowerCase(),
                    "auto" === o.display && (o.display = v.CSS.Values.getDisplayType(s))),
                    o.visibility !== i && null !== o.visibility && (o.visibility = o.visibility.toString().toLowerCase()),
                    o.mobileHA = o.mobileHA && v.State.isMobile && !v.State.isGingerbread,
                    !1 === o.queue ? o.delay ? setTimeout(t, o.delay) : t() : $.queue(s, o.queue, (function(e, r) {
                        return !0 === r ? (k.promise && k.resolver(b),
                        !0) : (v.velocityQueueEntryFlag = !0,
                        void t(e))
                    }
                    )),
                    "" !== o.queue && "fx" !== o.queue || "inprogress" === $.queue(s)[0] || $.dequeue(s)
                }
                var f = t && ($.isPlainObject(t.properties) && !t.properties.names || d.isString(t.properties)), u, m, y, b, P, E;
                if (d.isWrapped(this) ? (u = !1,
                y = 0,
                b = this,
                m = this) : (u = !0,
                y = 1,
                b = f ? t.elements : t),
                b = s(b)) {
                    f ? (P = t.properties,
                    E = t.options) : (P = arguments[y],
                    E = arguments[y + 1]);
                    var C = b.length
                      , T = 0;
                    if ("stop" !== P && !$.isPlainObject(E)) {
                        var w = y + 1;
                        E = {};
                        for (var A = w; A < arguments.length; A++)
                            d.isArray(arguments[A]) || !/^(fast|normal|slow)$/i.test(arguments[A]) && !/^\d/.test(arguments[A]) ? d.isString(arguments[A]) || d.isArray(arguments[A]) ? E.easing = arguments[A] : d.isFunction(arguments[A]) && (E.complete = arguments[A]) : E.duration = arguments[A]
                    }
                    var k = {
                        promise: null,
                        resolver: null,
                        rejecter: null
                    }, _;
                    switch (u && v.Promise && (k.promise = new v.Promise((function(t, e) {
                        k.resolver = t,
                        k.rejecter = e
                    }
                    ))),
                    P) {
                    case "scroll":
                        _ = "scroll";
                        break;
                    case "reverse":
                        _ = "reverse";
                        break;
                    case "stop":
                        $.each(b, (function(t, e) {
                            a(e) && a(e).delayTimer && (clearTimeout(a(e).delayTimer.setTimeout),
                            a(e).delayTimer.next && a(e).delayTimer.next(),
                            delete a(e).delayTimer)
                        }
                        ));
                        var D = [];
                        return $.each(v.State.calls, (function(t, e) {
                            e && $.each(e[1], (function(r, n) {
                                var s = d.isString(E) ? E : "";
                                return E !== i && e[2].queue !== s || void $.each(b, (function(e, r) {
                                    r === n && (E !== i && ($.each($.queue(r, s), (function(t, e) {
                                        d.isFunction(e) && e(null, !0)
                                    }
                                    )),
                                    $.queue(r, s, [])),
                                    a(r) && "" === s && $.each(a(r).tweensContainer, (function(t, e) {
                                        e.endValue = e.currentValue
                                    }
                                    )),
                                    D.push(t))
                                }
                                ))
                            }
                            ))
                        }
                        )),
                        $.each(D, (function(t, e) {
                            c(e, !0)
                        }
                        )),
                        k.promise && k.resolver(b),
                        o();
                    default:
                        if (!$.isPlainObject(P) || d.isEmptyObject(P)) {
                            if (d.isString(P) && v.Redirects[P]) {
                                var M, F = (M = $.extend({}, E)).duration, I = M.delay || 0;
                                return !0 === M.backwards && (b = $.extend(!0, [], b).reverse()),
                                $.each(b, (function(t, e) {
                                    parseFloat(M.stagger) ? M.delay = I + parseFloat(M.stagger) * t : d.isFunction(M.stagger) && (M.delay = I + M.stagger.call(e, t, C)),
                                    M.drag && (M.duration = parseFloat(F) || (/^(callout|transition)/.test(P) ? 1e3 : g),
                                    M.duration = Math.max(M.duration * (M.backwards ? 1 - t / C : (t + 1) / C), .75 * M.duration, 200)),
                                    v.Redirects[P].call(e, e, M || {}, t, C, b, k.promise ? k : i)
                                }
                                )),
                                o()
                            }
                            var V = "Velocity: First argument (" + P + ") was not a property map, a known action, or a registered redirect. Aborting.";
                            return k.promise ? k.rejecter(new Error(V)) : console.log(V),
                            o()
                        }
                        _ = "start"
                    }
                    var R = {
                        lastParent: null,
                        lastPosition: null,
                        lastFontSize: null,
                        lastPercentToPxWidth: null,
                        lastPercentToPxHeight: null,
                        lastEmToPx: null,
                        remToPx: null,
                        vwToPx: null,
                        vhToPx: null
                    }, B = [], M, L;
                    if ($.each(b, (function(t, e) {
                        d.isNode(e) && l.call(e)
                    }
                    )),
                    (M = $.extend({}, v.defaults, E)).loop = parseInt(M.loop),
                    L = 2 * M.loop - 1,
                    M.loop)
                        for (var N = 0; L > N; N++) {
                            var O = {
                                delay: M.delay,
                                progress: M.progress
                            };
                            N === L - 1 && (O.display = M.display,
                            O.visibility = M.visibility,
                            O.complete = M.complete),
                            S(b, "reverse", O)
                        }
                    return o()
                }
            };
            (v = $.extend(S, v)).animate = S;
            var P = e.requestAnimationFrame || u;
            return v.State.isMobile || r.hidden === i || r.addEventListener("visibilitychange", (function() {
                r.hidden ? (P = function(t) {
                    return setTimeout((function() {
                        t(!0)
                    }
                    ), 16)
                }
                ,
                p()) : P = e.requestAnimationFrame || u
            }
            )),
            t.Velocity = v,
            t !== e && (t.fn.velocity = S,
            t.fn.velocity.defaults = v.defaults),
            $.each(["Down", "Up"], (function(t, e) {
                v.Redirects["slide" + e] = function(t, r, n, s, a, o) {
                    var l = $.extend({}, r)
                      , h = l.begin
                      , p = l.complete
                      , c = {
                        height: "",
                        marginTop: "",
                        marginBottom: "",
                        paddingTop: "",
                        paddingBottom: ""
                    }
                      , f = {};
                    l.display === i && (l.display = "Down" === e ? "inline" === v.CSS.Values.getDisplayType(t) ? "inline-block" : "block" : "none"),
                    l.begin = function() {
                        for (var r in h && h.call(a, a),
                        c) {
                            f[r] = t.style[r];
                            var i = v.CSS.getPropertyValue(t, r);
                            c[r] = "Down" === e ? [i, 0] : [0, i]
                        }
                        f.overflow = t.style.overflow,
                        t.style.overflow = "hidden"
                    }
                    ,
                    l.complete = function() {
                        for (var e in f)
                            t.style[e] = f[e];
                        p && p.call(a, a),
                        o && o.resolver(a)
                    }
                    ,
                    v(t, c, l)
                }
            }
            )),
            $.each(["In", "Out"], (function(t, e) {
                v.Redirects["fade" + e] = function(t, r, n, s, a, o) {
                    var l = $.extend({}, r)
                      , h = {
                        opacity: "In" === e ? 1 : 0
                    }
                      , p = l.complete;
                    l.complete = n !== s - 1 ? l.begin = null : function() {
                        p && p.call(a, a),
                        o && o.resolver(a)
                    }
                    ,
                    l.display === i && (l.display = "In" === e ? "auto" : "none"),
                    v(this, h, l)
                }
            }
            )),
            v
        }
        jQuery.fn.velocity = jQuery.fn.animate
    }(window.jQuery || window.Zepto || window, window, document)
}
)),
jQuery(document).ready((function($) {
    function t(t) {
        var r = t.width() / 2
          , i = t.offset().left + r
          , n = t.offset().top + r - $(window).scrollTop()
          , s = e(n, i, r, $(window).height(), $(window).width());
        return t.css("position", "fixed").velocity({
            top: n - r,
            left: i - r,
            translateX: 0
        }, 0),
        s
    }
    function e(t, e, r, i, n) {
        var s = e > i / 2 ? e : i - e
          , a = t > n / 2 ? t : n - t;
        return Math.ceil(Math.sqrt(Math.pow(s, 2) + Math.pow(a, 2)) / r)
    }
    function r(t, e, r) {
        t.velocity({
            scale: e
        }, 400, (function() {
            $("body").toggleClass("overflow-hidden", r),
            r ? t.parents(".cd-section").addClass("modal-is-visible").end().off("webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend") : t.removeClass("is-visible").removeAttr("style").siblings('[data-type="modal-trigger"]').removeClass("to-circle")
        }
        ))
    }
    function i() {
        var t = $(".cd-section.modal-is-visible").find(".cd-modal-bg")
          , r = t.width() / 2
          , i = t.siblings(".btn").offset().top + r - $(window).scrollTop()
          , n = t.siblings(".btn").offset().left + r
          , s = e(i, n, r, $(window).height(), $(window).width());
        t.velocity({
            top: i - r,
            left: n - r,
            scale: s
        }, 0)
    }
    function n() {
        var t = $(".cd-section.modal-is-visible");
        t.removeClass("modal-is-visible").one("webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend", (function() {
            r(t.find(".cd-modal-bg"), 1, !1)
        }
        )),
        t.parents(".no-csstransitions").length > 0 && r(t.find(".cd-modal-bg"), 1, !1)
    }
    $('[data-type="modal-trigger"]').on("click", (function() {
        var e = $(this)
          , i = t(e.next(".cd-modal-bg"));
        e.addClass("to-circle"),
        e.next(".cd-modal-bg").addClass("is-visible").one("webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend", (function() {
            r(e.next(".cd-modal-bg"), i, !0)
        }
        )),
        e.parents(".no-csstransitions").length > 0 && r(e.next(".cd-modal-bg"), i, !0)
    }
    )),
    $(".cd-section .cd-modal-close").on("click", (function() {
        n()
    }
    )),
    $(document).keyup((function(t) {
        "27" == t.which && n()
    }
    )),
    $(window).on("resize", (function() {
        $(".cd-section.modal-is-visible").length > 0 && window.requestAnimationFrame(i)
    }
    ))
}
)),
$(document).ready((function() {
    $("body").addClass("js"),
    $("a[href*=\\#]:not([href=\\#])").click((function() {
        if (location.pathname.replace(/^\//, "") === this.pathname.replace(/^\//, "") && location.hostname === this.hostname) {
            var t = $(this.hash);
            if ((t = t.length ? t : $("[name=" + this.hash.slice(1) + "]")).length)
                return $("html,body").animate({
                    scrollTop: t.offset().top
                }, 1e3),
                !1
        }
    }
    ))
}
)),
$(document).ready((function() {
    $.keyNav(),
    $.whenPressed("left_arrow", (function() {
        $("a.nav-prev").navigateTo()
    }
    )),
    $.whenPressed("right_arrow", (function() {
        $("a.nav-next").navigateTo()
    }
    ));
    var t = 300
      , e = 1200
      , r = 700
      , i = $(".cd-top");
    $(window).scroll((function() {
        $(this).scrollTop() > t ? i.addClass("cd-is-visible") : i.removeClass("cd-is-visible cd-fade-out"),
        $(this).scrollTop() > e && i.addClass("cd-fade-out")
    }
    )),
    i.on("click", (function(t) {
        t.preventDefault(),
        $("body,html").animate({
            scrollTop: 0
        }, r)
    }
    )),
    $((function() {
        function t(t, e) {
            t.each((function() {
                var t = $(this), r = t.attr("data-os-animation"), i = t.attr("data-os-animation-delay"), n;
                t.css({
                    "-webkit-animation-delay": i,
                    "-moz-animation-delay": i,
                    "animation-delay": i
                }),
                (e || t).waypoint((function() {
                    t.addClass("animated").addClass(r)
                }
                ), {
                    triggerOnce: !0,
                    offset: "90%"
                })
            }
            ))
        }
        t($(".os-animation"))
    }
    )),
    $((function() {
        var t = document.getElementById("swipeNavigation")
          , e = document.getElementById("nextURL")
          , r = document.getElementById("prevURL");
        if (null !== t) {
            var i = new Hammer(t);
            function n(t) {
                return "function" == typeof t.getAttribute && t.getAttribute("href") ? t.getAttribute("href") : "#"
            }
            i.on("swipeleft", (function(t) {
                window.location = n(e)
            }
            )),
            i.on("swiperight", (function(t) {
                window.location = n(r)
            }
            ))
        }
    }
    )),
    function(t, e, r, i) {
        "use strict";
        function n(t, e, r) {
            return setTimeout(h(t, r), e)
        }
        function s(t, e, r) {
            return !!Array.isArray(t) && (a(t, r[e], r),
            !0)
        }
        function a(t, e, r) {
            var n;
            if (t)
                if (t.forEach)
                    t.forEach(e, r);
                else if (t.length !== i)
                    for (n = 0; n < t.length; )
                        e.call(r, t[n], n, t),
                        n++;
                else
                    for (n in t)
                        t.hasOwnProperty(n) && e.call(r, t[n], n, t)
        }
        function o(e, r, i) {
            var n = "DEPRECATED METHOD: " + r + "\n" + i + " AT \n";
            return function() {
                var r = new Error("get-stack-trace")
                  , i = r && r.stack ? r.stack.replace(/^[^\(]+?[\n$]/gm, "").replace(/^\s+at\s+/gm, "").replace(/^Object.<anonymous>\s*\(/gm, "{anonymous}()@") : "Unknown Stack Trace"
                  , s = t.console && (t.console.warn || t.console.log);
                return s && s.call(t.console, n, i),
                e.apply(this, arguments)
            }
        }
        function l(t, e, r) {
            var i, n = e.prototype;
            (i = t.prototype = Object.create(n)).constructor = t,
            i._super = n,
            r && ct(i, r)
        }
        function h(t, e) {
            return function() {
                return t.apply(e, arguments)
            }
        }
        function p(t, e) {
            return typeof t == dt ? t.apply(e && e[0] || i, e) : t
        }
        function c(t, e) {
            return t === i ? e : t
        }
        function f(t, e, r) {
            a(g(e), (function(e) {
                t.addEventListener(e, r, !1)
            }
            ))
        }
        function u(t, e, r) {
            a(g(e), (function(e) {
                t.removeEventListener(e, r, !1)
            }
            ))
        }
        function d(t, e) {
            for (; t; ) {
                if (t == e)
                    return !0;
                t = t.parentNode
            }
            return !1
        }
        function m(t, e) {
            return t.indexOf(e) > -1
        }
        function g(t) {
            return t.trim().split(/\s+/g)
        }
        function y(t, e, r) {
            if (t.indexOf && !r)
                return t.indexOf(e);
            for (var i = 0; i < t.length; ) {
                if (r && t[i][r] == e || !r && t[i] === e)
                    return i;
                i++
            }
            return -1
        }
        function v(t) {
            return Array.prototype.slice.call(t, 0)
        }
        function b(t, e, r) {
            for (var i = [], n = [], s = 0; s < t.length; ) {
                var a = e ? t[s][e] : t[s];
                y(n, a) < 0 && i.push(t[s]),
                n[s] = a,
                s++
            }
            return r && (i = e ? i.sort((function(t, r) {
                return t[e] > r[e]
            }
            )) : i.sort()),
            i
        }
        function x(t, e) {
            for (var r, n, s = e[0].toUpperCase() + e.slice(1), a = 0; a < ft.length; ) {
                if ((n = (r = ft[a]) ? r + s : e)in t)
                    return n;
                a++
            }
            return i
        }
        function S() {
            return xt++
        }
        function P(e) {
            var r = e.ownerDocument || e;
            return r.defaultView || r.parentWindow || t
        }
        function E(t, e) {
            var r = this;
            this.manager = t,
            this.callback = e,
            this.element = t.element,
            this.target = t.options.inputTarget,
            this.domHandler = function(e) {
                p(t.options.enable, [t]) && r.handler(e)
            }
            ,
            this.init()
        }
        function C(t) {
            var e, r = t.options.inputClass;
            return new (e = r || (Et ? N : Ct ? G : Pt ? j : L))(t,T)
        }
        function T(t, e, r) {
            var i = r.pointers.length
              , n = r.changedPointers.length
              , s = e & Dt && i - n == 0
              , a = e & (Ft | It) && i - n == 0;
            r.isFirst = !!s,
            r.isFinal = !!a,
            s && (t.session = {}),
            r.eventType = e,
            w(t, r),
            t.emit("hammer.input", r),
            t.recognize(r),
            t.session.prevInput = r
        }
        function w(t, e) {
            var r = t.session
              , i = e.pointers
              , n = i.length;
            r.firstInput || (r.firstInput = _(e)),
            n > 1 && !r.firstMultiple ? r.firstMultiple = _(e) : 1 === n && (r.firstMultiple = !1);
            var s = r.firstInput
              , a = r.firstMultiple
              , o = a ? a.center : s.center
              , l = e.center = D(i);
            e.timeStamp = yt(),
            e.deltaTime = e.timeStamp - s.timeStamp,
            e.angle = V(o, l),
            e.distance = I(o, l),
            A(r, e),
            e.offsetDirection = F(e.deltaX, e.deltaY);
            var h = M(e.deltaTime, e.deltaX, e.deltaY);
            e.overallVelocityX = h.x,
            e.overallVelocityY = h.y,
            e.overallVelocity = gt(h.x) > gt(h.y) ? h.x : h.y,
            e.scale = a ? B(a.pointers, i) : 1,
            e.rotation = a ? R(a.pointers, i) : 0,
            e.maxPointers = r.prevInput ? e.pointers.length > r.prevInput.maxPointers ? e.pointers.length : r.prevInput.maxPointers : e.pointers.length,
            k(r, e);
            var p = t.element;
            d(e.srcEvent.target, p) && (p = e.srcEvent.target),
            e.target = p
        }
        function A(t, e) {
            var r = e.center
              , i = t.offsetDelta || {}
              , n = t.prevDelta || {}
              , s = t.prevInput || {};
            e.eventType !== Dt && s.eventType !== Ft || (n = t.prevDelta = {
                x: s.deltaX || 0,
                y: s.deltaY || 0
            },
            i = t.offsetDelta = {
                x: r.x,
                y: r.y
            }),
            e.deltaX = n.x + (r.x - i.x),
            e.deltaY = n.y + (r.y - i.y)
        }
        function k(t, e) {
            var r, n, s, a, o = t.lastInterval || e, l = e.timeStamp - o.timeStamp;
            if (e.eventType != It && (l > _t || o.velocity === i)) {
                var h = e.deltaX - o.deltaX
                  , p = e.deltaY - o.deltaY
                  , c = M(l, h, p);
                n = c.x,
                s = c.y,
                r = gt(c.x) > gt(c.y) ? c.x : c.y,
                a = F(h, p),
                t.lastInterval = e
            } else
                r = o.velocity,
                n = o.velocityX,
                s = o.velocityY,
                a = o.direction;
            e.velocity = r,
            e.velocityX = n,
            e.velocityY = s,
            e.direction = a
        }
        function _(t) {
            for (var e = [], r = 0; r < t.pointers.length; )
                e[r] = {
                    clientX: mt(t.pointers[r].clientX),
                    clientY: mt(t.pointers[r].clientY)
                },
                r++;
            return {
                timeStamp: yt(),
                pointers: e,
                center: D(e),
                deltaX: t.deltaX,
                deltaY: t.deltaY
            }
        }
        function D(t) {
            var e = t.length;
            if (1 === e)
                return {
                    x: mt(t[0].clientX),
                    y: mt(t[0].clientY)
                };
            for (var r = 0, i = 0, n = 0; e > n; )
                r += t[n].clientX,
                i += t[n].clientY,
                n++;
            return {
                x: mt(r / e),
                y: mt(i / e)
            }
        }
        function M(t, e, r) {
            return {
                x: e / t || 0,
                y: r / t || 0
            }
        }
        function F(t, e) {
            return t === e ? Vt : gt(t) >= gt(e) ? 0 > t ? Rt : Bt : 0 > e ? Lt : Nt
        }
        function I(t, e, r) {
            r || (r = Ht);
            var i = e[r[0]] - t[r[0]]
              , n = e[r[1]] - t[r[1]];
            return Math.sqrt(i * i + n * n)
        }
        function V(t, e, r) {
            r || (r = Ht);
            var i = e[r[0]] - t[r[0]]
              , n = e[r[1]] - t[r[1]];
            return 180 * Math.atan2(n, i) / Math.PI
        }
        function R(t, e) {
            return V(e[1], e[0], jt) + V(t[1], t[0], jt)
        }
        function B(t, e) {
            return I(e[0], e[1], jt) / I(t[0], t[1], jt)
        }
        function L() {
            this.evEl = Wt,
            this.evWin = $t,
            this.pressed = !1,
            E.apply(this, arguments)
        }
        function N() {
            this.evEl = Ut,
            this.evWin = Zt,
            E.apply(this, arguments),
            this.store = this.manager.session.pointerEvents = []
        }
        function O() {
            this.evTarget = Jt,
            this.evWin = Qt,
            this.started = !1,
            E.apply(this, arguments)
        }
        function z(t, e) {
            var r = v(t.touches)
              , i = v(t.changedTouches);
            return e & (Ft | It) && (r = b(r.concat(i), "identifier", !0)),
            [r, i]
        }
        function G() {
            this.evTarget = ee,
            this.targetIds = {},
            E.apply(this, arguments)
        }
        function H(t, e) {
            var r = v(t.touches)
              , i = this.targetIds;
            if (e & (Dt | Mt) && 1 === r.length)
                return i[r[0].identifier] = !0,
                [r, r];
            var n, s, a = v(t.changedTouches), o = [], l = this.target;
            if (s = r.filter((function(t) {
                return d(t.target, l)
            }
            )),
            e === Dt)
                for (n = 0; n < s.length; )
                    i[s[n].identifier] = !0,
                    n++;
            for (n = 0; n < a.length; )
                i[a[n].identifier] && o.push(a[n]),
                e & (Ft | It) && delete i[a[n].identifier],
                n++;
            return o.length ? [b(s.concat(o), "identifier", !0), o] : void 0
        }
        function j() {
            E.apply(this, arguments);
            var t = h(this.handler, this);
            this.touch = new G(this.manager,t),
            this.mouse = new L(this.manager,t),
            this.primaryTouch = null,
            this.lastTouches = []
        }
        function q(t, e) {
            t & Dt ? (this.primaryTouch = e.changedPointers[0].identifier,
            W.call(this, e)) : t & (Ft | It) && W.call(this, e)
        }
        function W(t) {
            var e = t.changedPointers[0];
            if (e.identifier === this.primaryTouch) {
                var r = {
                    x: e.clientX,
                    y: e.clientY
                };
                this.lastTouches.push(r);
                var i = this.lastTouches
                  , n = function() {
                    var t = i.indexOf(r);
                    t > -1 && i.splice(t, 1)
                };
                setTimeout(n, re)
            }
        }
        function X(t) {
            for (var e = t.srcEvent.clientX, r = t.srcEvent.clientY, i = 0; i < this.lastTouches.length; i++) {
                var n = this.lastTouches[i]
                  , s = Math.abs(e - n.x)
                  , a = Math.abs(r - n.y);
                if (ie >= s && ie >= a)
                    return !0
            }
            return !1
        }
        function Y(t, e) {
            this.manager = t,
            this.set(e)
        }
        function U(t) {
            if (m(t, he))
                return he;
            var e = m(t, pe)
              , r = m(t, ce);
            return e && r ? he : e || r ? e ? pe : ce : m(t, le) ? le : oe
        }
        function Z() {
            if (!se)
                return !1;
            var e = {}
              , r = t.CSS && t.CSS.supports;
            return ["auto", "manipulation", "pan-y", "pan-x", "pan-x pan-y", "none"].forEach((function(i) {
                e[i] = !r || t.CSS.supports("touch-action", i)
            }
            )),
            e
        }
        function K(t) {
            this.options = ct({}, this.defaults, t || {}),
            this.id = S(),
            this.manager = null,
            this.options.enable = c(this.options.enable, !0),
            this.state = ue,
            this.simultaneous = {},
            this.requireFail = []
        }
        function J(t) {
            return t & ve ? "cancel" : t & ge ? "end" : t & me ? "move" : t & de ? "start" : ""
        }
        function $(t) {
            return t == Nt ? "down" : t == Lt ? "up" : t == Rt ? "left" : t == Bt ? "right" : ""
        }
        function Q(t, e) {
            var r = e.manager;
            return r ? r.get(t) : t
        }
        function tt() {
            K.apply(this, arguments)
        }
        function et() {
            tt.apply(this, arguments),
            this.pX = null,
            this.pY = null
        }
        function rt() {
            tt.apply(this, arguments)
        }
        function it() {
            K.apply(this, arguments),
            this._timer = null,
            this._input = null
        }
        function nt() {
            tt.apply(this, arguments)
        }
        function st() {
            tt.apply(this, arguments)
        }
        function at() {
            K.apply(this, arguments),
            this.pTime = !1,
            this.pCenter = !1,
            this._timer = null,
            this._input = null,
            this.count = 0
        }
        function ot(t, e) {
            return (e = e || {}).recognizers = c(e.recognizers, ot.defaults.preset),
            new lt(t,e)
        }
        function lt(t, e) {
            this.options = ct({}, ot.defaults, e || {}),
            this.options.inputTarget = this.options.inputTarget || t,
            this.handlers = {},
            this.session = {},
            this.recognizers = [],
            this.oldCssProps = {},
            this.element = t,
            this.input = C(this),
            this.touchAction = new Y(this,this.options.touchAction),
            ht(this, !0),
            a(this.options.recognizers, (function(t) {
                var e = this.add(new t[0](t[1]));
                t[2] && e.recognizeWith(t[2]),
                t[3] && e.requireFailure(t[3])
            }
            ), this)
        }
        function ht(t, e) {
            var r = t.element, i;
            r.style && (a(t.options.cssProps, (function(n, s) {
                i = x(r.style, s),
                e ? (t.oldCssProps[i] = r.style[i],
                r.style[i] = n) : r.style[i] = t.oldCssProps[i] || ""
            }
            )),
            e || (t.oldCssProps = {}))
        }
        function pt(t, r) {
            var i = e.createEvent("Event");
            i.initEvent(t, !0, !0),
            i.gesture = r,
            r.target.dispatchEvent(i)
        }
        var ct, ft = ["", "webkit", "Moz", "MS", "ms", "o"], ut = e.createElement("div"), dt = "function", mt = Math.round, gt = Math.abs, yt = Date.now;
        ct = "function" != typeof Object.assign ? function(t) {
            if (t === i || null === t)
                throw new TypeError("Cannot convert undefined or null to object");
            for (var e = Object(t), r = 1; r < arguments.length; r++) {
                var n = arguments[r];
                if (n !== i && null !== n)
                    for (var s in n)
                        n.hasOwnProperty(s) && (e[s] = n[s])
            }
            return e
        }
        : Object.assign;
        var vt = o((function(t, e, r) {
            for (var n = Object.keys(e), s = 0; s < n.length; )
                (!r || r && t[n[s]] === i) && (t[n[s]] = e[n[s]]),
                s++;
            return t
        }
        ), "extend", "Use `assign`.")
          , bt = o((function(t, e) {
            return vt(t, e, !0)
        }
        ), "merge", "Use `assign`.")
          , xt = 1
          , St = /mobile|tablet|ip(ad|hone|od)|android/i
          , Pt = "ontouchstart"in t
          , Et = x(t, "PointerEvent") !== i
          , Ct = Pt && St.test(navigator.userAgent)
          , Tt = "touch"
          , wt = "pen"
          , At = "mouse"
          , kt = "kinect"
          , _t = 25
          , Dt = 1
          , Mt = 2
          , Ft = 4
          , It = 8
          , Vt = 1
          , Rt = 2
          , Bt = 4
          , Lt = 8
          , Nt = 16
          , Ot = Rt | Bt
          , zt = Lt | Nt
          , Gt = Ot | zt
          , Ht = ["x", "y"]
          , jt = ["clientX", "clientY"];
        E.prototype = {
            handler: function() {},
            init: function() {
                this.evEl && f(this.element, this.evEl, this.domHandler),
                this.evTarget && f(this.target, this.evTarget, this.domHandler),
                this.evWin && f(P(this.element), this.evWin, this.domHandler)
            },
            destroy: function() {
                this.evEl && u(this.element, this.evEl, this.domHandler),
                this.evTarget && u(this.target, this.evTarget, this.domHandler),
                this.evWin && u(P(this.element), this.evWin, this.domHandler)
            }
        };
        var qt = {
            mousedown: Dt,
            mousemove: Mt,
            mouseup: Ft
        }
          , Wt = "mousedown"
          , $t = "mousemove mouseup";
        l(L, E, {
            handler: function(t) {
                var e = qt[t.type];
                e & Dt && 0 === t.button && (this.pressed = !0),
                e & Mt && 1 !== t.which && (e = Ft),
                this.pressed && (e & Ft && (this.pressed = !1),
                this.callback(this.manager, e, {
                    pointers: [t],
                    changedPointers: [t],
                    pointerType: At,
                    srcEvent: t
                }))
            }
        });
        var Xt = {
            pointerdown: Dt,
            pointermove: Mt,
            pointerup: Ft,
            pointercancel: It,
            pointerout: It
        }
          , Yt = {
            2: Tt,
            3: wt,
            4: At,
            5: kt
        }
          , Ut = "pointerdown"
          , Zt = "pointermove pointerup pointercancel";
        t.MSPointerEvent && !t.PointerEvent && (Ut = "MSPointerDown",
        Zt = "MSPointerMove MSPointerUp MSPointerCancel"),
        l(N, E, {
            handler: function(t) {
                var e = this.store
                  , r = !1
                  , i = t.type.toLowerCase().replace("ms", "")
                  , n = Xt[i]
                  , s = Yt[t.pointerType] || t.pointerType
                  , a = s == Tt
                  , o = y(e, t.pointerId, "pointerId");
                n & Dt && (0 === t.button || a) ? 0 > o && (e.push(t),
                o = e.length - 1) : n & (Ft | It) && (r = !0),
                0 > o || (e[o] = t,
                this.callback(this.manager, n, {
                    pointers: e,
                    changedPointers: [t],
                    pointerType: s,
                    srcEvent: t
                }),
                r && e.splice(o, 1))
            }
        });
        var Kt = {
            touchstart: Dt,
            touchmove: Mt,
            touchend: Ft,
            touchcancel: It
        }
          , Jt = "touchstart"
          , Qt = "touchstart touchmove touchend touchcancel";
        l(O, E, {
            handler: function(t) {
                var e = Kt[t.type];
                if (e === Dt && (this.started = !0),
                this.started) {
                    var r = z.call(this, t, e);
                    e & (Ft | It) && r[0].length - r[1].length == 0 && (this.started = !1),
                    this.callback(this.manager, e, {
                        pointers: r[0],
                        changedPointers: r[1],
                        pointerType: Tt,
                        srcEvent: t
                    })
                }
            }
        });
        var te = {
            touchstart: Dt,
            touchmove: Mt,
            touchend: Ft,
            touchcancel: It
        }
          , ee = "touchstart touchmove touchend touchcancel";
        l(G, E, {
            handler: function(t) {
                var e = te[t.type]
                  , r = H.call(this, t, e);
                r && this.callback(this.manager, e, {
                    pointers: r[0],
                    changedPointers: r[1],
                    pointerType: Tt,
                    srcEvent: t
                })
            }
        });
        var re = 2500
          , ie = 25;
        l(j, E, {
            handler: function(t, e, r) {
                var i = r.pointerType == Tt
                  , n = r.pointerType == At;
                if (!(n && r.sourceCapabilities && r.sourceCapabilities.firesTouchEvents)) {
                    if (i)
                        q.call(this, e, r);
                    else if (n && X.call(this, r))
                        return;
                    this.callback(t, e, r)
                }
            },
            destroy: function() {
                this.touch.destroy(),
                this.mouse.destroy()
            }
        });
        var ne = x(ut.style, "touchAction")
          , se = ne !== i
          , ae = "compute"
          , oe = "auto"
          , le = "manipulation"
          , he = "none"
          , pe = "pan-x"
          , ce = "pan-y"
          , fe = Z();
        Y.prototype = {
            set: function(t) {
                t == ae && (t = this.compute()),
                se && this.manager.element.style && fe[t] && (this.manager.element.style[ne] = t),
                this.actions = t.toLowerCase().trim()
            },
            update: function() {
                this.set(this.manager.options.touchAction)
            },
            compute: function() {
                var t = [];
                return a(this.manager.recognizers, (function(e) {
                    p(e.options.enable, [e]) && (t = t.concat(e.getTouchAction()))
                }
                )),
                U(t.join(" "))
            },
            preventDefaults: function(t) {
                var e = t.srcEvent
                  , r = t.offsetDirection;
                if (!this.manager.session.prevented) {
                    var i = this.actions
                      , n = m(i, he) && !fe[he]
                      , s = m(i, ce) && !fe[ce]
                      , a = m(i, pe) && !fe[pe];
                    if (n) {
                        var o = 1 === t.pointers.length
                          , l = t.distance < 2
                          , h = t.deltaTime < 250;
                        if (o && l && h)
                            return
                    }
                    return a && s ? void 0 : n || s && r & Ot || a && r & zt ? this.preventSrc(e) : void 0
                }
                e.preventDefault()
            },
            preventSrc: function(t) {
                this.manager.session.prevented = !0,
                t.preventDefault()
            }
        };
        var ue = 1
          , de = 2
          , me = 4
          , ge = 8
          , ye = ge
          , ve = 16
          , be = 32;
        K.prototype = {
            defaults: {},
            set: function(t) {
                return ct(this.options, t),
                this.manager && this.manager.touchAction.update(),
                this
            },
            recognizeWith: function(t) {
                if (s(t, "recognizeWith", this))
                    return this;
                var e = this.simultaneous;
                return e[(t = Q(t, this)).id] || (e[t.id] = t,
                t.recognizeWith(this)),
                this
            },
            dropRecognizeWith: function(t) {
                return s(t, "dropRecognizeWith", this) || (t = Q(t, this),
                delete this.simultaneous[t.id]),
                this
            },
            requireFailure: function(t) {
                if (s(t, "requireFailure", this))
                    return this;
                var e = this.requireFail;
                return -1 === y(e, t = Q(t, this)) && (e.push(t),
                t.requireFailure(this)),
                this
            },
            dropRequireFailure: function(t) {
                if (s(t, "dropRequireFailure", this))
                    return this;
                t = Q(t, this);
                var e = y(this.requireFail, t);
                return e > -1 && this.requireFail.splice(e, 1),
                this
            },
            hasRequireFailures: function() {
                return this.requireFail.length > 0
            },
            canRecognizeWith: function(t) {
                return !!this.simultaneous[t.id]
            },
            emit: function(t) {
                function e(e) {
                    r.manager.emit(e, t)
                }
                var r = this
                  , i = this.state;
                ge > i && e(r.options.event + J(i)),
                e(r.options.event),
                t.additionalEvent && e(t.additionalEvent),
                i >= ge && e(r.options.event + J(i))
            },
            tryEmit: function(t) {
                return this.canEmit() ? this.emit(t) : void (this.state = be)
            },
            canEmit: function() {
                for (var t = 0; t < this.requireFail.length; ) {
                    if (!(this.requireFail[t].state & (be | ue)))
                        return !1;
                    t++
                }
                return !0
            },
            recognize: function(t) {
                var e = ct({}, t);
                return p(this.options.enable, [this, e]) ? (this.state & (ye | ve | be) && (this.state = ue),
                this.state = this.process(e),
                void (this.state & (de | me | ge | ve) && this.tryEmit(e))) : (this.reset(),
                void (this.state = be))
            },
            process: function(t) {},
            getTouchAction: function() {},
            reset: function() {}
        },
        l(tt, K, {
            defaults: {
                pointers: 1
            },
            attrTest: function(t) {
                var e = this.options.pointers;
                return 0 === e || t.pointers.length === e
            },
            process: function(t) {
                var e = this.state
                  , r = t.eventType
                  , i = e & (de | me)
                  , n = this.attrTest(t);
                return i && (r & It || !n) ? e | ve : i || n ? r & Ft ? e | ge : e & de ? e | me : de : be
            }
        }),
        l(et, tt, {
            defaults: {
                event: "pan",
                threshold: 10,
                pointers: 1,
                direction: Gt
            },
            getTouchAction: function() {
                var t = this.options.direction
                  , e = [];
                return t & Ot && e.push(ce),
                t & zt && e.push(pe),
                e
            },
            directionTest: function(t) {
                var e = this.options
                  , r = !0
                  , i = t.distance
                  , n = t.direction
                  , s = t.deltaX
                  , a = t.deltaY;
                return n & e.direction || (e.direction & Ot ? (n = 0 === s ? Vt : 0 > s ? Rt : Bt,
                r = s != this.pX,
                i = Math.abs(t.deltaX)) : (n = 0 === a ? Vt : 0 > a ? Lt : Nt,
                r = a != this.pY,
                i = Math.abs(t.deltaY))),
                t.direction = n,
                r && i > e.threshold && n & e.direction
            },
            attrTest: function(t) {
                return tt.prototype.attrTest.call(this, t) && (this.state & de || !(this.state & de) && this.directionTest(t))
            },
            emit: function(t) {
                this.pX = t.deltaX,
                this.pY = t.deltaY;
                var e = $(t.direction);
                e && (t.additionalEvent = this.options.event + e),
                this._super.emit.call(this, t)
            }
        }),
        l(rt, tt, {
            defaults: {
                event: "pinch",
                threshold: 0,
                pointers: 2
            },
            getTouchAction: function() {
                return [he]
            },
            attrTest: function(t) {
                return this._super.attrTest.call(this, t) && (Math.abs(t.scale - 1) > this.options.threshold || this.state & de)
            },
            emit: function(t) {
                if (1 !== t.scale) {
                    var e = t.scale < 1 ? "in" : "out";
                    t.additionalEvent = this.options.event + e
                }
                this._super.emit.call(this, t)
            }
        }),
        l(it, K, {
            defaults: {
                event: "press",
                pointers: 1,
                time: 251,
                threshold: 9
            },
            getTouchAction: function() {
                return [oe]
            },
            process: function(t) {
                var e = this.options
                  , r = t.pointers.length === e.pointers
                  , i = t.distance < e.threshold
                  , s = t.deltaTime > e.time;
                if (this._input = t,
                !i || !r || t.eventType & (Ft | It) && !s)
                    this.reset();
                else if (t.eventType & Dt)
                    this.reset(),
                    this._timer = n((function() {
                        this.state = ye,
                        this.tryEmit()
                    }
                    ), e.time, this);
                else if (t.eventType & Ft)
                    return ye;
                return be
            },
            reset: function() {
                clearTimeout(this._timer)
            },
            emit: function(t) {
                this.state === ye && (t && t.eventType & Ft ? this.manager.emit(this.options.event + "up", t) : (this._input.timeStamp = yt(),
                this.manager.emit(this.options.event, this._input)))
            }
        }),
        l(nt, tt, {
            defaults: {
                event: "rotate",
                threshold: 0,
                pointers: 2
            },
            getTouchAction: function() {
                return [he]
            },
            attrTest: function(t) {
                return this._super.attrTest.call(this, t) && (Math.abs(t.rotation) > this.options.threshold || this.state & de)
            }
        }),
        l(st, tt, {
            defaults: {
                event: "swipe",
                threshold: 10,
                velocity: .3,
                direction: Ot | zt,
                pointers: 1
            },
            getTouchAction: function() {
                return et.prototype.getTouchAction.call(this)
            },
            attrTest: function(t) {
                var e, r = this.options.direction;
                return r & (Ot | zt) ? e = t.overallVelocity : r & Ot ? e = t.overallVelocityX : r & zt && (e = t.overallVelocityY),
                this._super.attrTest.call(this, t) && r & t.offsetDirection && t.distance > this.options.threshold && t.maxPointers == this.options.pointers && gt(e) > this.options.velocity && t.eventType & Ft
            },
            emit: function(t) {
                var e = $(t.offsetDirection);
                e && this.manager.emit(this.options.event + e, t),
                this.manager.emit(this.options.event, t)
            }
        }),
        l(at, K, {
            defaults: {
                event: "tap",
                pointers: 1,
                taps: 1,
                interval: 300,
                time: 250,
                threshold: 9,
                posThreshold: 10
            },
            getTouchAction: function() {
                return [le]
            },
            process: function(t) {
                var e = this.options
                  , r = t.pointers.length === e.pointers
                  , i = t.distance < e.threshold
                  , s = t.deltaTime < e.time;
                if (this.reset(),
                t.eventType & Dt && 0 === this.count)
                    return this.failTimeout();
                if (i && s && r) {
                    if (t.eventType != Ft)
                        return this.failTimeout();
                    var a = !this.pTime || t.timeStamp - this.pTime < e.interval, o = !this.pCenter || I(this.pCenter, t.center) < e.posThreshold, l;
                    if (this.pTime = t.timeStamp,
                    this.pCenter = t.center,
                    o && a ? this.count += 1 : this.count = 1,
                    this._input = t,
                    0 === this.count % e.taps)
                        return this.hasRequireFailures() ? (this._timer = n((function() {
                            this.state = ye,
                            this.tryEmit()
                        }
                        ), e.interval, this),
                        de) : ye
                }
                return be
            },
            failTimeout: function() {
                return this._timer = n((function() {
                    this.state = be
                }
                ), this.options.interval, this),
                be
            },
            reset: function() {
                clearTimeout(this._timer)
            },
            emit: function() {
                this.state == ye && (this._input.tapCount = this.count,
                this.manager.emit(this.options.event, this._input))
            }
        }),
        ot.VERSION = "2.0.8",
        ot.defaults = {
            domEvents: !1,
            touchAction: ae,
            enable: !0,
            inputTarget: null,
            inputClass: null,
            preset: [[nt, {
                enable: !1
            }], [rt, {
                enable: !1
            }, ["rotate"]], [st, {
                direction: Ot
            }], [et, {
                direction: Ot
            }, ["swipe"]], [at], [at, {
                event: "doubletap",
                taps: 2
            }, ["tap"]], [it]],
            cssProps: {
                userSelect: "none",
                touchSelect: "none",
                touchCallout: "none",
                contentZooming: "none",
                userDrag: "none",
                tapHighlightColor: "rgba(0,0,0,0)"
            }
        };
        var xe = 1, Se = 2, Pe;
        lt.prototype = {
            set: function(t) {
                return ct(this.options, t),
                t.touchAction && this.touchAction.update(),
                t.inputTarget && (this.input.destroy(),
                this.input.target = t.inputTarget,
                this.input.init()),
                this
            },
            stop: function(t) {
                this.session.stopped = t ? 2 : 1
            },
            recognize: function(t) {
                var e = this.session;
                if (!e.stopped) {
                    this.touchAction.preventDefaults(t);
                    var r, i = this.recognizers, n = e.curRecognizer;
                    (!n || n && n.state & ye) && (n = e.curRecognizer = null);
                    for (var s = 0; s < i.length; )
                        r = i[s],
                        2 === e.stopped || n && r != n && !r.canRecognizeWith(n) ? r.reset() : r.recognize(t),
                        !n && r.state & (de | me | ge) && (n = e.curRecognizer = r),
                        s++
                }
            },
            get: function(t) {
                if (t instanceof K)
                    return t;
                for (var e = this.recognizers, r = 0; r < e.length; r++)
                    if (e[r].options.event == t)
                        return e[r];
                return null
            },
            add: function(t) {
                if (s(t, "add", this))
                    return this;
                var e = this.get(t.options.event);
                return e && this.remove(e),
                this.recognizers.push(t),
                t.manager = this,
                this.touchAction.update(),
                t
            },
            remove: function(t) {
                if (s(t, "remove", this))
                    return this;
                if (t = this.get(t)) {
                    var e = this.recognizers
                      , r = y(e, t);
                    -1 !== r && (e.splice(r, 1),
                    this.touchAction.update())
                }
                return this
            },
            on: function(t, e) {
                if (t !== i && e !== i) {
                    var r = this.handlers;
                    return a(g(t), (function(t) {
                        r[t] = r[t] || [],
                        r[t].push(e)
                    }
                    )),
                    this
                }
            },
            off: function(t, e) {
                if (t !== i) {
                    var r = this.handlers;
                    return a(g(t), (function(t) {
                        e ? r[t] && r[t].splice(y(r[t], e), 1) : delete r[t]
                    }
                    )),
                    this
                }
            },
            emit: function(t, e) {
                this.options.domEvents && pt(t, e);
                var r = this.handlers[t] && this.handlers[t].slice();
                if (r && r.length) {
                    e.type = t,
                    e.preventDefault = function() {
                        e.srcEvent.preventDefault()
                    }
                    ;
                    for (var i = 0; i < r.length; )
                        r[i](e),
                        i++
                }
            },
            destroy: function() {
                this.element && ht(this, !1),
                this.handlers = {},
                this.session = {},
                this.input.destroy(),
                this.element = null
            }
        },
        ct(ot, {
            INPUT_START: Dt,
            INPUT_MOVE: Mt,
            INPUT_END: Ft,
            INPUT_CANCEL: It,
            STATE_POSSIBLE: ue,
            STATE_BEGAN: de,
            STATE_CHANGED: me,
            STATE_ENDED: ge,
            STATE_RECOGNIZED: ye,
            STATE_CANCELLED: ve,
            STATE_FAILED: be,
            DIRECTION_NONE: Vt,
            DIRECTION_LEFT: Rt,
            DIRECTION_RIGHT: Bt,
            DIRECTION_UP: Lt,
            DIRECTION_DOWN: Nt,
            DIRECTION_HORIZONTAL: Ot,
            DIRECTION_VERTICAL: zt,
            DIRECTION_ALL: Gt,
            Manager: lt,
            Input: E,
            TouchAction: Y,
            TouchInput: G,
            MouseInput: L,
            PointerEventInput: N,
            TouchMouseInput: j,
            SingleTouchInput: O,
            Recognizer: K,
            AttrRecognizer: tt,
            Tap: at,
            Pan: et,
            Swipe: st,
            Pinch: rt,
            Rotate: nt,
            Press: it,
            on: f,
            off: u,
            each: a,
            merge: bt,
            extend: vt,
            assign: ct,
            inherit: l,
            bindFn: h,
            prefixed: x
        }),
        (void 0 !== t ? t : "undefined" != typeof self ? self : {}).Hammer = ot,
        "function" == typeof define && define.amd ? define((function() {
            return ot
        }
        )) : "undefined" != typeof module && module.exports ? module.exports = ot : t[r] = ot
    }(window, document, "Hammer")
}
)),
"undefined" != typeof navigator && function(t, e) {
    "object" == typeof exports && "undefined" != typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : (t = "undefined" != typeof globalThis ? globalThis : t || self).lottie = e()
}(this, (function() {
    "use strict";
    function createTag(t) {
        return document.createElement(t)
    }
    function extendPrototype(t, e) {
        var r, i, n = t.length;
        for (r = 0; r < n; r += 1)
            for (var s in i = t[r].prototype)
                Object.prototype.hasOwnProperty.call(i, s) && (e.prototype[s] = i[s])
    }
    function getDescriptor(t, e) {
        return Object.getOwnPropertyDescriptor(t, e)
    }
    function createProxyFunction(t) {
        function e() {}
        return e.prototype = t,
        e
    }
    function createSizedArray(t) {
        return Array.apply(null, {
            length: t
        })
    }
    function _typeof$6(t) {
        return _typeof$6 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        }
        : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }
        ,
        _typeof$6(t)
    }
    function ProjectInterface$1() {
        return {}
    }
    function roundValues(t) {
        _shouldRoundValues = !!t
    }
    function bmRnd(t) {
        return _shouldRoundValues ? Math.round(t) : t
    }
    function styleDiv(t) {
        t.style.position = "absolute",
        t.style.top = 0,
        t.style.left = 0,
        t.style.display = "block",
        t.style.transformOrigin = "0 0",
        t.style.webkitTransformOrigin = "0 0",
        t.style.backfaceVisibility = "visible",
        t.style.webkitBackfaceVisibility = "visible",
        t.style.transformStyle = "preserve-3d",
        t.style.webkitTransformStyle = "preserve-3d",
        t.style.mozTransformStyle = "preserve-3d"
    }
    function BMEnterFrameEvent(t, e, r, i) {
        this.type = t,
        this.currentTime = e,
        this.totalTime = r,
        this.direction = i < 0 ? -1 : 1
    }
    function BMCompleteEvent(t, e) {
        this.type = t,
        this.direction = e < 0 ? -1 : 1
    }
    function BMCompleteLoopEvent(t, e, r, i) {
        this.type = t,
        this.currentLoop = r,
        this.totalLoops = e,
        this.direction = i < 0 ? -1 : 1
    }
    function BMSegmentStartEvent(t, e, r) {
        this.type = t,
        this.firstFrame = e,
        this.totalFrames = r
    }
    function BMDestroyEvent(t, e) {
        this.type = t,
        this.target = e
    }
    function BMRenderFrameErrorEvent(t, e) {
        this.type = "renderFrameError",
        this.nativeError = t,
        this.currentTime = e
    }
    function BMConfigErrorEvent(t) {
        this.type = "configError",
        this.nativeError = t
    }
    function BMAnimationConfigErrorEvent(t, e) {
        this.type = t,
        this.nativeError = e
    }
    function HSVtoRGB(t, e, r) {
        var i, n, s, a, o, l, h, p;
        switch (l = r * (1 - e),
        h = r * (1 - (o = 6 * t - (a = Math.floor(6 * t))) * e),
        p = r * (1 - (1 - o) * e),
        a % 6) {
        case 0:
            i = r,
            n = p,
            s = l;
            break;
        case 1:
            i = h,
            n = r,
            s = l;
            break;
        case 2:
            i = l,
            n = r,
            s = p;
            break;
        case 3:
            i = l,
            n = h,
            s = r;
            break;
        case 4:
            i = p,
            n = l,
            s = r;
            break;
        case 5:
            i = r,
            n = l,
            s = h
        }
        return [i, n, s]
    }
    function RGBtoHSV(t, e, r) {
        var i, n = Math.max(t, e, r), s = Math.min(t, e, r), a = n - s, o = 0 === n ? 0 : a / n, l = n / 255;
        switch (n) {
        case s:
            i = 0;
            break;
        case t:
            i = e - r + a * (e < r ? 6 : 0),
            i /= 6 * a;
            break;
        case e:
            i = r - t + 2 * a,
            i /= 6 * a;
            break;
        case r:
            i = t - e + 4 * a,
            i /= 6 * a
        }
        return [i, o, l]
    }
    function addSaturationToRGB(t, e) {
        var r = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
        return r[1] += e,
        r[1] > 1 ? r[1] = 1 : r[1] <= 0 && (r[1] = 0),
        HSVtoRGB(r[0], r[1], r[2])
    }
    function addBrightnessToRGB(t, e) {
        var r = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
        return r[2] += e,
        r[2] > 1 ? r[2] = 1 : r[2] < 0 && (r[2] = 0),
        HSVtoRGB(r[0], r[1], r[2])
    }
    function addHueToRGB(t, e) {
        var r = RGBtoHSV(255 * t[0], 255 * t[1], 255 * t[2]);
        return r[0] += e / 360,
        r[0] > 1 ? r[0] -= 1 : r[0] < 0 && (r[0] += 1),
        HSVtoRGB(r[0], r[1], r[2])
    }
    function createNS(t) {
        return document.createElementNS(svgNS, t)
    }
    function _typeof$5(t) {
        return _typeof$5 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        }
        : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }
        ,
        _typeof$5(t)
    }
    function BaseEvent() {}
    function getRenderer(t) {
        return renderers[t]
    }
    function _typeof$4(t) {
        return _typeof$4 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        }
        : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }
        ,
        _typeof$4(t)
    }
    function bezFunction() {
        function t(t, e, r, i, n, s) {
            var a = t * i + e * n + r * s - n * i - s * t - r * e;
            return a > -.001 && a < .001
        }
        function e(t) {
            this.segmentLength = 0,
            this.points = new Array(t)
        }
        function r(t, e) {
            this.partialLength = t,
            this.point = e
        }
        function i(t, e) {
            var r = e.percents
              , i = e.lengths
              , n = r.length
              , s = bmFloor((n - 1) * t)
              , a = t * e.addedLength
              , o = 0;
            if (s === n - 1 || 0 === s || a === i[s])
                return r[s];
            for (var l = i[s] > a ? -1 : 1, h = !0; h; )
                if (i[s] <= a && i[s + 1] > a ? (o = (a - i[s]) / (i[s + 1] - i[s]),
                h = !1) : s += l,
                s < 0 || s >= n - 1) {
                    if (s === n - 1)
                        return r[s];
                    h = !1
                }
            return r[s] + (r[s + 1] - r[s]) * o
        }
        var n = Math, s = function(t, e, r, i) {
            var n, s, a, o, l, h, p = getDefaultCurveSegments(), c = 0, f = [], u = [], d = bezierLengthPool.newElement();
            for (a = r.length,
            n = 0; n < p; n += 1) {
                for (l = n / (p - 1),
                h = 0,
                s = 0; s < a; s += 1)
                    o = bmPow(1 - l, 3) * t[s] + 3 * bmPow(1 - l, 2) * l * r[s] + 3 * (1 - l) * bmPow(l, 2) * i[s] + bmPow(l, 3) * e[s],
                    f[s] = o,
                    null !== u[s] && (h += bmPow(f[s] - u[s], 2)),
                    u[s] = f[s];
                h && (c += h = bmSqrt(h)),
                d.percents[n] = l,
                d.lengths[n] = c
            }
            return d.addedLength = c,
            d
        }, a, o = (a = {},
        function(i, n, s, o) {
            var l = (i[0] + "_" + i[1] + "_" + n[0] + "_" + n[1] + "_" + s[0] + "_" + s[1] + "_" + o[0] + "_" + o[1]).replace(/\./g, "p");
            if (!a[l]) {
                var h, p, c, f, u, d, m, g = getDefaultCurveSegments(), y = 0, v = null;
                2 === i.length && (i[0] !== n[0] || i[1] !== n[1]) && t(i[0], i[1], n[0], n[1], i[0] + s[0], i[1] + s[1]) && t(i[0], i[1], n[0], n[1], n[0] + o[0], n[1] + o[1]) && (g = 2);
                var b = new e(g);
                for (c = s.length,
                h = 0; h < g; h += 1) {
                    for (m = createSizedArray(c),
                    u = h / (g - 1),
                    d = 0,
                    p = 0; p < c; p += 1)
                        f = bmPow(1 - u, 3) * i[p] + 3 * bmPow(1 - u, 2) * u * (i[p] + s[p]) + 3 * (1 - u) * bmPow(u, 2) * (n[p] + o[p]) + bmPow(u, 3) * n[p],
                        m[p] = f,
                        null !== v && (d += bmPow(m[p] - v[p], 2));
                    y += d = bmSqrt(d),
                    b.points[h] = new r(d,m),
                    v = m
                }
                b.segmentLength = y,
                a[l] = b
            }
            return a[l]
        }
        ), l = createTypedArray("float32", 8);
        return {
            getSegmentsLength: function(t) {
                var e, r = segmentsLengthPool.newElement(), i = t.c, n = t.v, a = t.o, o = t.i, l = t._length, h = r.lengths, p = 0;
                for (e = 0; e < l - 1; e += 1)
                    h[e] = s(n[e], n[e + 1], a[e], o[e + 1]),
                    p += h[e].addedLength;
                return i && l && (h[e] = s(n[e], n[0], a[e], o[0]),
                p += h[e].addedLength),
                r.totalLength = p,
                r
            },
            getNewSegment: function(t, e, r, s, a, o, h) {
                a < 0 ? a = 0 : a > 1 && (a = 1);
                var p, c = i(a, h), f = i(o = o > 1 ? 1 : o, h), u = t.length, d = 1 - c, m = 1 - f, g = d * d * d, y = c * d * d * 3, v = c * c * d * 3, b = c * c * c, x = d * d * m, S = c * d * m + d * c * m + d * d * f, P = c * c * m + d * c * f + c * d * f, E = c * c * f, C = d * m * m, T = c * m * m + d * f * m + d * m * f, w = c * f * m + d * f * f + c * m * f, A = c * f * f, k = m * m * m, _ = f * m * m + m * f * m + m * m * f, D = f * f * m + m * f * f + f * m * f, M = f * f * f;
                for (p = 0; p < u; p += 1)
                    l[4 * p] = n.round(1e3 * (g * t[p] + y * r[p] + v * s[p] + b * e[p])) / 1e3,
                    l[4 * p + 1] = n.round(1e3 * (x * t[p] + S * r[p] + P * s[p] + E * e[p])) / 1e3,
                    l[4 * p + 2] = n.round(1e3 * (C * t[p] + T * r[p] + w * s[p] + A * e[p])) / 1e3,
                    l[4 * p + 3] = n.round(1e3 * (k * t[p] + _ * r[p] + D * s[p] + M * e[p])) / 1e3;
                return l
            },
            getPointInSegment: function(t, e, r, s, a, o) {
                var l = i(a, o)
                  , h = 1 - l;
                return [n.round(1e3 * (h * h * h * t[0] + (l * h * h + h * l * h + h * h * l) * r[0] + (l * l * h + h * l * l + l * h * l) * s[0] + l * l * l * e[0])) / 1e3, n.round(1e3 * (h * h * h * t[1] + (l * h * h + h * l * h + h * h * l) * r[1] + (l * l * h + h * l * l + l * h * l) * s[1] + l * l * l * e[1])) / 1e3]
            },
            buildBezierData: o,
            pointOnLine2D: t,
            pointOnLine3D: function(e, r, i, s, a, o, l, h, p) {
                if (0 === i && 0 === o && 0 === p)
                    return t(e, r, s, a, l, h);
                var c, f = n.sqrt(n.pow(s - e, 2) + n.pow(a - r, 2) + n.pow(o - i, 2)), u = n.sqrt(n.pow(l - e, 2) + n.pow(h - r, 2) + n.pow(p - i, 2)), d = n.sqrt(n.pow(l - s, 2) + n.pow(h - a, 2) + n.pow(p - o, 2));
                return (c = f > u ? f > d ? f - u - d : d - u - f : d > u ? d - u - f : u - f - d) > -1e-4 && c < 1e-4
            }
        }
    }
    function DynamicPropertyContainer() {}
    function ShapePath() {
        this.c = !1,
        this._length = 0,
        this._maxLength = 8,
        this.v = createSizedArray(this._maxLength),
        this.o = createSizedArray(this._maxLength),
        this.i = createSizedArray(this._maxLength)
    }
    function ShapeCollection() {
        this._length = 0,
        this._maxLength = 4,
        this.shapes = createSizedArray(this._maxLength)
    }
    function _typeof$3(t) {
        return _typeof$3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        }
        : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }
        ,
        _typeof$3(t)
    }
    function setLocation(t) {
        setLocationHref(t)
    }
    function searchAnimations() {
        !0 === standalone ? animationManager.searchAnimations(animationData, standalone, renderer) : animationManager.searchAnimations()
    }
    function setSubframeRendering(t) {
        setSubframeEnabled(t)
    }
    function setPrefix(t) {
        setIdPrefix(t)
    }
    function loadAnimation(t) {
        return !0 === standalone && (t.animationData = JSON.parse(animationData)),
        animationManager.loadAnimation(t)
    }
    function setQuality(t) {
        if ("string" == typeof t)
            switch (t) {
            case "high":
                setDefaultCurveSegments(200);
                break;
            default:
            case "medium":
                setDefaultCurveSegments(50);
                break;
            case "low":
                setDefaultCurveSegments(10)
            }
        else
            !isNaN(t) && t > 1 && setDefaultCurveSegments(t);
        getDefaultCurveSegments() >= 50 ? roundValues(!1) : roundValues(!0)
    }
    function inBrowser() {
        return "undefined" != typeof navigator
    }
    function installPlugin(t, e) {
        "expressions" === t && setExpressionsPlugin(e)
    }
    function getFactory(t) {
        switch (t) {
        case "propertyFactory":
            return PropertyFactory;
        case "shapePropertyFactory":
            return ShapePropertyFactory;
        case "matrix":
            return Matrix;
        default:
            return null
        }
    }
    function checkReady() {
        "complete" === document.readyState && (clearInterval(readyStateCheckInterval),
        searchAnimations())
    }
    function getQueryVariable(t) {
        for (var e = queryString.split("&"), r = 0; r < e.length; r += 1) {
            var i = e[r].split("=");
            if (decodeURIComponent(i[0]) == t)
                return decodeURIComponent(i[1])
        }
        return null
    }
    function ShapeModifier() {}
    function TrimModifier() {}
    function PuckerAndBloatModifier() {}
    function RepeaterModifier() {}
    function RoundCornersModifier() {}
    function floatEqual(t, e) {
        return 1e5 * Math.abs(t - e) <= Math.min(Math.abs(t), Math.abs(e))
    }
    function floatZero(t) {
        return Math.abs(t) <= 1e-5
    }
    function lerp(t, e, r) {
        return t * (1 - r) + e * r
    }
    function lerpPoint(t, e, r) {
        return [lerp(t[0], e[0], r), lerp(t[1], e[1], r)]
    }
    function quadRoots(t, e, r) {
        if (0 === t)
            return [];
        var i = e * e - 4 * t * r;
        if (i < 0)
            return [];
        var n = -e / (2 * t);
        if (0 === i)
            return [n];
        var s = Math.sqrt(i) / (2 * t);
        return [n - s, n + s]
    }
    function polynomialCoefficients(t, e, r, i) {
        return [3 * e - t - 3 * r + i, 3 * t - 6 * e + 3 * r, -3 * t + 3 * e, t]
    }
    function singlePoint(t) {
        return new PolynomialBezier(t,t,t,t,!1)
    }
    function PolynomialBezier(t, e, r, i, n) {
        n && pointEqual(t, e) && (e = lerpPoint(t, i, 1 / 3)),
        n && pointEqual(r, i) && (r = lerpPoint(t, i, 2 / 3));
        var s = polynomialCoefficients(t[0], e[0], r[0], i[0])
          , a = polynomialCoefficients(t[1], e[1], r[1], i[1]);
        this.a = [s[0], a[0]],
        this.b = [s[1], a[1]],
        this.c = [s[2], a[2]],
        this.d = [s[3], a[3]],
        this.points = [t, e, r, i]
    }
    function extrema(t, e) {
        var r = t.points[0][e]
          , i = t.points[t.points.length - 1][e];
        if (r > i) {
            var n = i;
            i = r,
            r = n
        }
        for (var s = quadRoots(3 * t.a[e], 2 * t.b[e], t.c[e]), a = 0; a < s.length; a += 1)
            if (s[a] > 0 && s[a] < 1) {
                var o = t.point(s[a])[e];
                o < r ? r = o : o > i && (i = o)
            }
        return {
            min: r,
            max: i
        }
    }
    function intersectData(t, e, r) {
        var i = t.boundingBox();
        return {
            cx: i.cx,
            cy: i.cy,
            width: i.width,
            height: i.height,
            bez: t,
            t: (e + r) / 2,
            t1: e,
            t2: r
        }
    }
    function splitData(t) {
        var e = t.bez.split(.5);
        return [intersectData(e[0], t.t1, t.t), intersectData(e[1], t.t, t.t2)]
    }
    function boxIntersect(t, e) {
        return 2 * Math.abs(t.cx - e.cx) < t.width + e.width && 2 * Math.abs(t.cy - e.cy) < t.height + e.height
    }
    function intersectsImpl(t, e, r, i, n, s) {
        if (boxIntersect(t, e))
            if (r >= s || t.width <= i && t.height <= i && e.width <= i && e.height <= i)
                n.push([t.t, e.t]);
            else {
                var a = splitData(t)
                  , o = splitData(e);
                intersectsImpl(a[0], o[0], r + 1, i, n, s),
                intersectsImpl(a[0], o[1], r + 1, i, n, s),
                intersectsImpl(a[1], o[0], r + 1, i, n, s),
                intersectsImpl(a[1], o[1], r + 1, i, n, s)
            }
    }
    function crossProduct(t, e) {
        return [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]]
    }
    function lineIntersection(t, e, r, i) {
        var n = [t[0], t[1], 1]
          , s = [e[0], e[1], 1]
          , a = [r[0], r[1], 1]
          , o = [i[0], i[1], 1]
          , l = crossProduct(crossProduct(n, s), crossProduct(a, o));
        return floatZero(l[2]) ? null : [l[0] / l[2], l[1] / l[2]]
    }
    function polarOffset(t, e, r) {
        return [t[0] + Math.cos(e) * r, t[1] - Math.sin(e) * r]
    }
    function pointDistance(t, e) {
        return Math.hypot(t[0] - e[0], t[1] - e[1])
    }
    function pointEqual(t, e) {
        return floatEqual(t[0], e[0]) && floatEqual(t[1], e[1])
    }
    function ZigZagModifier() {}
    function setPoint(t, e, r, i, n, s, a) {
        var o = r - Math.PI / 2
          , l = r + Math.PI / 2
          , h = e[0] + Math.cos(r) * i * n
          , p = e[1] - Math.sin(r) * i * n;
        t.setTripleAt(h, p, h + Math.cos(o) * s, p - Math.sin(o) * s, h + Math.cos(l) * a, p - Math.sin(l) * a, t.length())
    }
    function getPerpendicularVector(t, e) {
        var r = [e[0] - t[0], e[1] - t[1]]
          , i = .5 * -Math.PI;
        return [Math.cos(i) * r[0] - Math.sin(i) * r[1], Math.sin(i) * r[0] + Math.cos(i) * r[1]]
    }
    function getProjectingAngle(t, e) {
        var r = 0 === e ? t.length() - 1 : e - 1
          , i = (e + 1) % t.length()
          , n = getPerpendicularVector(t.v[r], t.v[i]);
        return Math.atan2(0, 1) - Math.atan2(n[1], n[0])
    }
    function zigZagCorner(t, e, r, i, n, s, a) {
        var o = getProjectingAngle(e, r)
          , l = e.v[r % e._length]
          , h = e.v[0 === r ? e._length - 1 : r - 1]
          , p = e.v[(r + 1) % e._length]
          , c = 2 === s ? Math.sqrt(Math.pow(l[0] - h[0], 2) + Math.pow(l[1] - h[1], 2)) : 0
          , f = 2 === s ? Math.sqrt(Math.pow(l[0] - p[0], 2) + Math.pow(l[1] - p[1], 2)) : 0;
        setPoint(t, e.v[r % e._length], o, a, i, f / (2 * (n + 1)), c / (2 * (n + 1)), s)
    }
    function zigZagSegment(t, e, r, i, n, s) {
        for (var a = 0; a < i; a += 1) {
            var o = (a + 1) / (i + 1)
              , l = 2 === n ? Math.sqrt(Math.pow(e.points[3][0] - e.points[0][0], 2) + Math.pow(e.points[3][1] - e.points[0][1], 2)) : 0
              , h = e.normalAngle(o);
            setPoint(t, e.point(o), h, s, r, l / (2 * (i + 1)), l / (2 * (i + 1)), n),
            s = -s
        }
        return s
    }
    function linearOffset(t, e, r) {
        var i = Math.atan2(e[0] - t[0], e[1] - t[1]);
        return [polarOffset(t, i, r), polarOffset(e, i, r)]
    }
    function offsetSegment(t, e) {
        var r, i, n, s, a, o, l;
        r = (l = linearOffset(t.points[0], t.points[1], e))[0],
        i = l[1],
        n = (l = linearOffset(t.points[1], t.points[2], e))[0],
        s = l[1],
        a = (l = linearOffset(t.points[2], t.points[3], e))[0],
        o = l[1];
        var h = lineIntersection(r, i, n, s);
        null === h && (h = i);
        var p = lineIntersection(a, o, n, s);
        return null === p && (p = a),
        new PolynomialBezier(r,h,p,o)
    }
    function joinLines(t, e, r, i, n) {
        var s = e.points[3]
          , a = r.points[0];
        if (3 === i)
            return s;
        if (pointEqual(s, a))
            return s;
        if (2 === i) {
            var o = -e.tangentAngle(1)
              , l = -r.tangentAngle(0) + Math.PI
              , h = lineIntersection(s, polarOffset(s, o + Math.PI / 2, 100), a, polarOffset(a, o + Math.PI / 2, 100))
              , p = h ? pointDistance(h, s) : pointDistance(s, a) / 2
              , c = polarOffset(s, o, 2 * p * roundCorner);
            return t.setXYAt(c[0], c[1], "o", t.length() - 1),
            c = polarOffset(a, l, 2 * p * roundCorner),
            t.setTripleAt(a[0], a[1], a[0], a[1], c[0], c[1], t.length()),
            a
        }
        var f = lineIntersection(pointEqual(s, e.points[2]) ? e.points[0] : e.points[2], s, a, pointEqual(a, r.points[1]) ? r.points[3] : r.points[1]);
        return f && pointDistance(f, s) < n ? (t.setTripleAt(f[0], f[1], f[0], f[1], f[0], f[1], t.length()),
        f) : s
    }
    function getIntersection(t, e) {
        var r = t.intersections(e);
        return r.length && floatEqual(r[0][0], 1) && r.shift(),
        r.length ? r[0] : null
    }
    function pruneSegmentIntersection(t, e) {
        var r = t.slice()
          , i = e.slice()
          , n = getIntersection(t[t.length - 1], e[0]);
        return n && (r[t.length - 1] = t[t.length - 1].split(n[0])[0],
        i[0] = e[0].split(n[1])[1]),
        t.length > 1 && e.length > 1 && (n = getIntersection(t[0], e[e.length - 1])) ? [[t[0].split(n[0])[0]], [e[e.length - 1].split(n[1])[1]]] : [r, i]
    }
    function pruneIntersections(t) {
        for (var e, r = 1; r < t.length; r += 1)
            e = pruneSegmentIntersection(t[r - 1], t[r]),
            t[r - 1] = e[0],
            t[r] = e[1];
        return t.length > 1 && (e = pruneSegmentIntersection(t[t.length - 1], t[0]),
        t[t.length - 1] = e[0],
        t[0] = e[1]),
        t
    }
    function offsetSegmentSplit(t, e) {
        var r, i, n, s, a = t.inflectionPoints();
        if (0 === a.length)
            return [offsetSegment(t, e)];
        if (1 === a.length || floatEqual(a[1], 1))
            return r = (n = t.split(a[0]))[0],
            i = n[1],
            [offsetSegment(r, e), offsetSegment(i, e)];
        r = (n = t.split(a[0]))[0];
        var o = (a[1] - a[0]) / (1 - a[0]);
        return s = (n = n[1].split(o))[0],
        i = n[1],
        [offsetSegment(r, e), offsetSegment(s, e), offsetSegment(i, e)]
    }
    function OffsetPathModifier() {}
    function getFontProperties(t) {
        for (var e = t.fStyle ? t.fStyle.split(" ") : [], r = "normal", i = "normal", n = e.length, s = 0; s < n; s += 1)
            switch (e[s].toLowerCase()) {
            case "italic":
                i = "italic";
                break;
            case "bold":
                r = "700";
                break;
            case "black":
                r = "900";
                break;
            case "medium":
                r = "500";
                break;
            case "regular":
            case "normal":
                r = "400";
                break;
            case "light":
            case "thin":
                r = "200"
            }
        return {
            style: i,
            weight: t.fWeight || r
        }
    }
    function RenderableElement() {}
    function SliderEffect(t, e, r) {
        this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
    }
    function AngleEffect(t, e, r) {
        this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
    }
    function ColorEffect(t, e, r) {
        this.p = PropertyFactory.getProp(e, t.v, 1, 0, r)
    }
    function PointEffect(t, e, r) {
        this.p = PropertyFactory.getProp(e, t.v, 1, 0, r)
    }
    function LayerIndexEffect(t, e, r) {
        this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
    }
    function MaskIndexEffect(t, e, r) {
        this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
    }
    function CheckboxEffect(t, e, r) {
        this.p = PropertyFactory.getProp(e, t.v, 0, 0, r)
    }
    function NoValueEffect() {
        this.p = {}
    }
    function EffectsManager(t, e) {
        var r, i = t.ef || [];
        this.effectElements = [];
        var n, s = i.length;
        for (r = 0; r < s; r += 1)
            n = new GroupEffect(i[r],e),
            this.effectElements.push(n)
    }
    function GroupEffect(t, e) {
        this.init(t, e)
    }
    function BaseElement() {}
    function FrameElement() {}
    function FootageElement(t, e, r) {
        this.initFrame(),
        this.initRenderable(),
        this.assetData = e.getAssetData(t.refId),
        this.footageData = e.imageLoader.getAsset(this.assetData),
        this.initBaseData(t, e, r)
    }
    function AudioElement(t, e, r) {
        this.initFrame(),
        this.initRenderable(),
        this.assetData = e.getAssetData(t.refId),
        this.initBaseData(t, e, r),
        this._isPlaying = !1,
        this._canPlay = !1;
        var i = this.globalData.getAssetsPath(this.assetData);
        this.audio = this.globalData.audioController.createAudio(i),
        this._currentTime = 0,
        this.globalData.audioController.addAudio(this),
        this._volumeMultiplier = 1,
        this._volume = 1,
        this._previousVolume = null,
        this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
            _placeholder: !0
        },
        this.lv = PropertyFactory.getProp(this, t.au && t.au.lv ? t.au.lv : {
            k: [100]
        }, 1, .01, this)
    }
    function BaseRenderer() {}
    function TransformElement() {}
    function MaskElement(t, e, r) {
        this.data = t,
        this.element = e,
        this.globalData = r,
        this.storedData = [],
        this.masksProperties = this.data.masksProperties || [],
        this.maskElement = null;
        var i, n, s = this.globalData.defs, a = this.masksProperties ? this.masksProperties.length : 0;
        this.viewData = createSizedArray(a),
        this.solidPath = "";
        var o, l, h, p, c, f, u = this.masksProperties, d = 0, m = [], g = createElementID(), y = "clipPath", v = "clip-path";
        for (i = 0; i < a; i += 1)
            if (("a" !== u[i].mode && "n" !== u[i].mode || u[i].inv || 100 !== u[i].o.k || u[i].o.x) && (y = "mask",
            v = "mask"),
            "s" !== u[i].mode && "i" !== u[i].mode || 0 !== d ? h = null : ((h = createNS("rect")).setAttribute("fill", "#ffffff"),
            h.setAttribute("width", this.element.comp.data.w || 0),
            h.setAttribute("height", this.element.comp.data.h || 0),
            m.push(h)),
            n = createNS("path"),
            "n" === u[i].mode)
                this.viewData[i] = {
                    op: PropertyFactory.getProp(this.element, u[i].o, 0, .01, this.element),
                    prop: ShapePropertyFactory.getShapeProp(this.element, u[i], 3),
                    elem: n,
                    lastPath: ""
                },
                s.appendChild(n);
            else {
                var b;
                if (d += 1,
                n.setAttribute("fill", "s" === u[i].mode ? "#000000" : "#ffffff"),
                n.setAttribute("clip-rule", "nonzero"),
                0 !== u[i].x.k ? (y = "mask",
                v = "mask",
                f = PropertyFactory.getProp(this.element, u[i].x, 0, null, this.element),
                b = createElementID(),
                (p = createNS("filter")).setAttribute("id", b),
                (c = createNS("feMorphology")).setAttribute("operator", "erode"),
                c.setAttribute("in", "SourceGraphic"),
                c.setAttribute("radius", "0"),
                p.appendChild(c),
                s.appendChild(p),
                n.setAttribute("stroke", "s" === u[i].mode ? "#000000" : "#ffffff")) : (c = null,
                f = null),
                this.storedData[i] = {
                    elem: n,
                    x: f,
                    expan: c,
                    lastPath: "",
                    lastOperator: "",
                    filterId: b,
                    lastRadius: 0
                },
                "i" === u[i].mode) {
                    l = m.length;
                    var x = createNS("g");
                    for (o = 0; o < l; o += 1)
                        x.appendChild(m[o]);
                    var S = createNS("mask");
                    S.setAttribute("mask-type", "alpha"),
                    S.setAttribute("id", g + "_" + d),
                    S.appendChild(n),
                    s.appendChild(S),
                    x.setAttribute("mask", "url(" + getLocationHref() + "#" + g + "_" + d + ")"),
                    m.length = 0,
                    m.push(x)
                } else
                    m.push(n);
                u[i].inv && !this.solidPath && (this.solidPath = this.createLayerSolidPath()),
                this.viewData[i] = {
                    elem: n,
                    lastPath: "",
                    op: PropertyFactory.getProp(this.element, u[i].o, 0, .01, this.element),
                    prop: ShapePropertyFactory.getShapeProp(this.element, u[i], 3),
                    invRect: h
                },
                this.viewData[i].prop.k || this.drawPath(u[i], this.viewData[i].prop.v, this.viewData[i])
            }
        for (this.maskElement = createNS(y),
        a = m.length,
        i = 0; i < a; i += 1)
            this.maskElement.appendChild(m[i]);
        d > 0 && (this.maskElement.setAttribute("id", g),
        this.element.maskedElement.setAttribute(v, "url(" + getLocationHref() + "#" + g + ")"),
        s.appendChild(this.maskElement)),
        this.viewData.length && this.element.addRenderableComponent(this)
    }
    function SVGEffects(t) {
        var e, r, i = "SourceGraphic", n = t.data.ef ? t.data.ef.length : 0, s = createElementID(), a = filtersFactory.createFilter(s, !0), o = 0;
        for (this.filters = [],
        e = 0; e < n; e += 1) {
            r = null;
            var l = t.data.ef[e].ty;
            registeredEffects[l] && (r = new (0,
            registeredEffects[l].effect)(a,t.effectsManager.effectElements[e],t,idPrefix + o,i),
            i = idPrefix + o,
            registeredEffects[l].countsAsEffect && (o += 1)),
            r && this.filters.push(r)
        }
        o && (t.globalData.defs.appendChild(a),
        t.layerElement.setAttribute("filter", "url(" + getLocationHref() + "#" + s + ")")),
        this.filters.length && t.addRenderableComponent(this)
    }
    function registerEffect(t, e, r) {
        registeredEffects[t] = {
            effect: e,
            countsAsEffect: r
        }
    }
    function SVGBaseElement() {}
    function HierarchyElement() {}
    function RenderableDOMElement() {}
    function IImageElement(t, e, r) {
        this.assetData = e.getAssetData(t.refId),
        this.initElement(t, e, r),
        this.sourceRect = {
            top: 0,
            left: 0,
            width: this.assetData.w,
            height: this.assetData.h
        }
    }
    function ProcessedElement(t, e) {
        this.elem = t,
        this.pos = e
    }
    function IShapeElement() {}
    function SVGShapeData(t, e, r) {
        this.caches = [],
        this.styles = [],
        this.transformers = t,
        this.lStr = "",
        this.sh = r,
        this.lvl = e,
        this._isAnimated = !!r.k;
        for (var i = 0, n = t.length; i < n; ) {
            if (t[i].mProps.dynamicProperties.length) {
                this._isAnimated = !0;
                break
            }
            i += 1
        }
    }
    function SVGStyleData(t, e) {
        this.data = t,
        this.type = t.ty,
        this.d = "",
        this.lvl = e,
        this._mdf = !1,
        this.closed = !0 === t.hd,
        this.pElem = createNS("path"),
        this.msElem = null
    }
    function DashProperty(t, e, r, i) {
        var n;
        this.elem = t,
        this.frameId = -1,
        this.dataProps = createSizedArray(e.length),
        this.renderer = r,
        this.k = !1,
        this.dashStr = "",
        this.dashArray = createTypedArray("float32", e.length ? e.length - 1 : 0),
        this.dashoffset = createTypedArray("float32", 1),
        this.initDynamicPropertyContainer(i);
        var s, a = e.length || 0;
        for (n = 0; n < a; n += 1)
            s = PropertyFactory.getProp(t, e[n].v, 0, 0, this),
            this.k = s.k || this.k,
            this.dataProps[n] = {
                n: e[n].n,
                p: s
            };
        this.k || this.getValue(!0),
        this._isAnimated = this.k
    }
    function SVGStrokeStyleData(t, e, r) {
        this.initDynamicPropertyContainer(t),
        this.getValue = this.iterateDynamicProperties,
        this.o = PropertyFactory.getProp(t, e.o, 0, .01, this),
        this.w = PropertyFactory.getProp(t, e.w, 0, null, this),
        this.d = new DashProperty(t,e.d || {},"svg",this),
        this.c = PropertyFactory.getProp(t, e.c, 1, 255, this),
        this.style = r,
        this._isAnimated = !!this._isAnimated
    }
    function SVGFillStyleData(t, e, r) {
        this.initDynamicPropertyContainer(t),
        this.getValue = this.iterateDynamicProperties,
        this.o = PropertyFactory.getProp(t, e.o, 0, .01, this),
        this.c = PropertyFactory.getProp(t, e.c, 1, 255, this),
        this.style = r
    }
    function SVGNoStyleData(t, e, r) {
        this.initDynamicPropertyContainer(t),
        this.getValue = this.iterateDynamicProperties,
        this.style = r
    }
    function GradientProperty(t, e, r) {
        this.data = e,
        this.c = createTypedArray("uint8c", 4 * e.p);
        var i = e.k.k[0].s ? e.k.k[0].s.length - 4 * e.p : e.k.k.length - 4 * e.p;
        this.o = createTypedArray("float32", i),
        this._cmdf = !1,
        this._omdf = !1,
        this._collapsable = this.checkCollapsable(),
        this._hasOpacity = i,
        this.initDynamicPropertyContainer(r),
        this.prop = PropertyFactory.getProp(t, e.k, 1, null, this),
        this.k = this.prop.k,
        this.getValue(!0)
    }
    function SVGGradientFillStyleData(t, e, r) {
        this.initDynamicPropertyContainer(t),
        this.getValue = this.iterateDynamicProperties,
        this.initGradientData(t, e, r)
    }
    function SVGGradientStrokeStyleData(t, e, r) {
        this.initDynamicPropertyContainer(t),
        this.getValue = this.iterateDynamicProperties,
        this.w = PropertyFactory.getProp(t, e.w, 0, null, this),
        this.d = new DashProperty(t,e.d || {},"svg",this),
        this.initGradientData(t, e, r),
        this._isAnimated = !!this._isAnimated
    }
    function ShapeGroupData() {
        this.it = [],
        this.prevViewData = [],
        this.gr = createNS("g")
    }
    function SVGTransformData(t, e, r) {
        this.transform = {
            mProps: t,
            op: e,
            container: r
        },
        this.elements = [],
        this._isAnimated = this.transform.mProps.dynamicProperties.length || this.transform.op.effectsSequence.length
    }
    function SVGShapeElement(t, e, r) {
        this.shapes = [],
        this.shapesData = t.shapes,
        this.stylesList = [],
        this.shapeModifiers = [],
        this.itemsData = [],
        this.processedElements = [],
        this.animatedContents = [],
        this.initElement(t, e, r),
        this.prevViewData = []
    }
    function LetterProps(t, e, r, i, n, s) {
        this.o = t,
        this.sw = e,
        this.sc = r,
        this.fc = i,
        this.m = n,
        this.p = s,
        this._mdf = {
            o: !0,
            sw: !!e,
            sc: !!r,
            fc: !!i,
            m: !0,
            p: !0
        }
    }
    function TextProperty(t, e) {
        this._frameId = initialDefaultFrame,
        this.pv = "",
        this.v = "",
        this.kf = !1,
        this._isFirstFrame = !0,
        this._mdf = !1,
        this.data = e,
        this.elem = t,
        this.comp = this.elem.comp,
        this.keysIndex = 0,
        this.canResize = !1,
        this.minimumFontSize = 1,
        this.effectsSequence = [],
        this.currentData = {
            ascent: 0,
            boxWidth: this.defaultBoxWidth,
            f: "",
            fStyle: "",
            fWeight: "",
            fc: "",
            j: "",
            justifyOffset: "",
            l: [],
            lh: 0,
            lineWidths: [],
            ls: "",
            of: "",
            s: "",
            sc: "",
            sw: 0,
            t: 0,
            tr: 0,
            sz: 0,
            ps: null,
            fillColorAnim: !1,
            strokeColorAnim: !1,
            strokeWidthAnim: !1,
            yOffset: 0,
            finalSize: 0,
            finalText: [],
            finalLineHeight: 0,
            __complete: !1
        },
        this.copyData(this.currentData, this.data.d.k[0].s),
        this.searchProperty() || this.completeTextData(this.currentData)
    }
    function TextAnimatorDataProperty(t, e, r) {
        var i = {
            propType: !1
        }
          , n = PropertyFactory.getProp
          , s = e.a;
        this.a = {
            r: s.r ? n(t, s.r, 0, degToRads, r) : i,
            rx: s.rx ? n(t, s.rx, 0, degToRads, r) : i,
            ry: s.ry ? n(t, s.ry, 0, degToRads, r) : i,
            sk: s.sk ? n(t, s.sk, 0, degToRads, r) : i,
            sa: s.sa ? n(t, s.sa, 0, degToRads, r) : i,
            s: s.s ? n(t, s.s, 1, .01, r) : i,
            a: s.a ? n(t, s.a, 1, 0, r) : i,
            o: s.o ? n(t, s.o, 0, .01, r) : i,
            p: s.p ? n(t, s.p, 1, 0, r) : i,
            sw: s.sw ? n(t, s.sw, 0, 0, r) : i,
            sc: s.sc ? n(t, s.sc, 1, 0, r) : i,
            fc: s.fc ? n(t, s.fc, 1, 0, r) : i,
            fh: s.fh ? n(t, s.fh, 0, 0, r) : i,
            fs: s.fs ? n(t, s.fs, 0, .01, r) : i,
            fb: s.fb ? n(t, s.fb, 0, .01, r) : i,
            t: s.t ? n(t, s.t, 0, 0, r) : i
        },
        this.s = TextSelectorProp.getTextSelectorProp(t, e.s, r),
        this.s.t = e.s.t
    }
    function TextAnimatorProperty(t, e, r) {
        this._isFirstFrame = !0,
        this._hasMaskedPath = !1,
        this._frameId = -1,
        this._textData = t,
        this._renderType = e,
        this._elem = r,
        this._animatorsData = createSizedArray(this._textData.a.length),
        this._pathData = {},
        this._moreOptions = {
            alignment: {}
        },
        this.renderedLetters = [],
        this.lettersChangedFlag = !1,
        this.initDynamicPropertyContainer(r)
    }
    function ITextElement() {}
    function SVGTextLottieElement(t, e, r) {
        this.textSpans = [],
        this.renderType = "svg",
        this.initElement(t, e, r)
    }
    function ISolidElement(t, e, r) {
        this.initElement(t, e, r)
    }
    function NullElement(t, e, r) {
        this.initFrame(),
        this.initBaseData(t, e, r),
        this.initFrame(),
        this.initTransform(t, e, r),
        this.initHierarchy()
    }
    function SVGRendererBase() {}
    function ICompElement() {}
    function SVGCompElement(t, e, r) {
        this.layers = t.layers,
        this.supports3d = !0,
        this.completeLayers = !1,
        this.pendingElements = [],
        this.elements = this.layers ? createSizedArray(this.layers.length) : [],
        this.initElement(t, e, r),
        this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
            _placeholder: !0
        }
    }
    function SVGRenderer(t, e) {
        this.animationItem = t,
        this.layers = null,
        this.renderedFrame = -1,
        this.svgElement = createNS("svg");
        var r = "";
        if (e && e.title) {
            var i = createNS("title")
              , n = createElementID();
            i.setAttribute("id", n),
            i.textContent = e.title,
            this.svgElement.appendChild(i),
            r += n
        }
        if (e && e.description) {
            var s = createNS("desc")
              , a = createElementID();
            s.setAttribute("id", a),
            s.textContent = e.description,
            this.svgElement.appendChild(s),
            r += " " + a
        }
        r && this.svgElement.setAttribute("aria-labelledby", r);
        var o = createNS("defs");
        this.svgElement.appendChild(o);
        var l = createNS("g");
        this.svgElement.appendChild(l),
        this.layerElement = l,
        this.renderConfig = {
            preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet",
            imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
            contentVisibility: e && e.contentVisibility || "visible",
            progressiveLoad: e && e.progressiveLoad || !1,
            hideOnTransparent: !(e && !1 === e.hideOnTransparent),
            viewBoxOnly: e && e.viewBoxOnly || !1,
            viewBoxSize: e && e.viewBoxSize || !1,
            className: e && e.className || "",
            id: e && e.id || "",
            focusable: e && e.focusable,
            filterSize: {
                width: e && e.filterSize && e.filterSize.width || "100%",
                height: e && e.filterSize && e.filterSize.height || "100%",
                x: e && e.filterSize && e.filterSize.x || "0%",
                y: e && e.filterSize && e.filterSize.y || "0%"
            },
            width: e && e.width,
            height: e && e.height,
            runExpressions: !e || void 0 === e.runExpressions || e.runExpressions
        },
        this.globalData = {
            _mdf: !1,
            frameNum: -1,
            defs: o,
            renderConfig: this.renderConfig
        },
        this.elements = [],
        this.pendingElements = [],
        this.destroyed = !1,
        this.rendererType = "svg"
    }
    function CVContextData() {
        var t;
        for (this.saved = [],
        this.cArrPos = 0,
        this.cTr = new Matrix,
        this.cO = 1,
        this.savedOp = createTypedArray("float32", 15),
        t = 0; t < 15; t += 1)
            this.saved[t] = createTypedArray("float32", 16);
        this._length = 15
    }
    function ShapeTransformManager() {
        this.sequences = {},
        this.sequenceList = [],
        this.transform_key_count = 0
    }
    function createCanvas(t, e) {
        if (featureSupport.offscreenCanvas)
            return new OffscreenCanvas(t,e);
        var r = createTag("canvas");
        return r.width = t,
        r.height = e,
        r
    }
    function CVEffects() {}
    function CVMaskElement(t, e) {
        var r;
        this.data = t,
        this.element = e,
        this.masksProperties = this.data.masksProperties || [],
        this.viewData = createSizedArray(this.masksProperties.length);
        var i = this.masksProperties.length
          , n = !1;
        for (r = 0; r < i; r += 1)
            "n" !== this.masksProperties[r].mode && (n = !0),
            this.viewData[r] = ShapePropertyFactory.getShapeProp(this.element, this.masksProperties[r], 3);
        this.hasMasks = n,
        n && this.element.addRenderableComponent(this)
    }
    function CVBaseElement() {}
    function CVShapeData(t, e, r, i) {
        this.styledShapes = [],
        this.tr = [0, 0, 0, 0, 0, 0];
        var n, s = 4;
        "rc" === e.ty ? s = 5 : "el" === e.ty ? s = 6 : "sr" === e.ty && (s = 7),
        this.sh = ShapePropertyFactory.getShapeProp(t, e, s, t);
        var a, o = r.length;
        for (n = 0; n < o; n += 1)
            r[n].closed || (a = {
                transforms: i.addTransformSequence(r[n].transforms),
                trNodes: []
            },
            this.styledShapes.push(a),
            r[n].elements.push(a))
    }
    function CVShapeElement(t, e, r) {
        this.shapes = [],
        this.shapesData = t.shapes,
        this.stylesList = [],
        this.itemsData = [],
        this.prevViewData = [],
        this.shapeModifiers = [],
        this.processedElements = [],
        this.transformsManager = new ShapeTransformManager,
        this.initElement(t, e, r)
    }
    function CVTextElement(t, e, r) {
        this.textSpans = [],
        this.yOffset = 0,
        this.fillColorAnim = !1,
        this.strokeColorAnim = !1,
        this.strokeWidthAnim = !1,
        this.stroke = !1,
        this.fill = !1,
        this.justifyOffset = 0,
        this.currentRender = null,
        this.renderType = "canvas",
        this.values = {
            fill: "rgba(0,0,0,0)",
            stroke: "rgba(0,0,0,0)",
            sWidth: 0,
            fValue: ""
        },
        this.initElement(t, e, r)
    }
    function CVImageElement(t, e, r) {
        this.assetData = e.getAssetData(t.refId),
        this.img = e.imageLoader.getAsset(this.assetData),
        this.initElement(t, e, r)
    }
    function CVSolidElement(t, e, r) {
        this.initElement(t, e, r)
    }
    function CanvasRendererBase(t, e) {
        this.animationItem = t,
        this.renderConfig = {
            clearCanvas: !e || void 0 === e.clearCanvas || e.clearCanvas,
            context: e && e.context || null,
            progressiveLoad: e && e.progressiveLoad || !1,
            preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet",
            imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
            contentVisibility: e && e.contentVisibility || "visible",
            className: e && e.className || "",
            id: e && e.id || ""
        },
        this.renderConfig.dpr = e && e.dpr || 1,
        this.animationItem.wrapper && (this.renderConfig.dpr = e && e.dpr || window.devicePixelRatio || 1),
        this.renderedFrame = -1,
        this.globalData = {
            frameNum: -1,
            _mdf: !1,
            renderConfig: this.renderConfig,
            currentGlobalAlpha: -1
        },
        this.contextData = new CVContextData,
        this.elements = [],
        this.pendingElements = [],
        this.transformMat = new Matrix,
        this.completeLayers = !1,
        this.rendererType = "canvas"
    }
    function CVCompElement(t, e, r) {
        this.completeLayers = !1,
        this.layers = t.layers,
        this.pendingElements = [],
        this.elements = createSizedArray(this.layers.length),
        this.initElement(t, e, r),
        this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
            _placeholder: !0
        }
    }
    function CanvasRenderer(t, e) {
        this.animationItem = t,
        this.renderConfig = {
            clearCanvas: !e || void 0 === e.clearCanvas || e.clearCanvas,
            context: e && e.context || null,
            progressiveLoad: e && e.progressiveLoad || !1,
            preserveAspectRatio: e && e.preserveAspectRatio || "xMidYMid meet",
            imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
            contentVisibility: e && e.contentVisibility || "visible",
            className: e && e.className || "",
            id: e && e.id || "",
            runExpressions: !e || void 0 === e.runExpressions || e.runExpressions
        },
        this.renderConfig.dpr = e && e.dpr || 1,
        this.animationItem.wrapper && (this.renderConfig.dpr = e && e.dpr || window.devicePixelRatio || 1),
        this.renderedFrame = -1,
        this.globalData = {
            frameNum: -1,
            _mdf: !1,
            renderConfig: this.renderConfig,
            currentGlobalAlpha: -1
        },
        this.contextData = new CVContextData,
        this.elements = [],
        this.pendingElements = [],
        this.transformMat = new Matrix,
        this.completeLayers = !1,
        this.rendererType = "canvas"
    }
    function HBaseElement() {}
    function HSolidElement(t, e, r) {
        this.initElement(t, e, r)
    }
    function HShapeElement(t, e, r) {
        this.shapes = [],
        this.shapesData = t.shapes,
        this.stylesList = [],
        this.shapeModifiers = [],
        this.itemsData = [],
        this.processedElements = [],
        this.animatedContents = [],
        this.shapesContainer = createNS("g"),
        this.initElement(t, e, r),
        this.prevViewData = [],
        this.currentBBox = {
            x: 999999,
            y: -999999,
            h: 0,
            w: 0
        }
    }
    function HTextElement(t, e, r) {
        this.textSpans = [],
        this.textPaths = [],
        this.currentBBox = {
            x: 999999,
            y: -999999,
            h: 0,
            w: 0
        },
        this.renderType = "svg",
        this.isMasked = !1,
        this.initElement(t, e, r)
    }
    function HCameraElement(t, e, r) {
        this.initFrame(),
        this.initBaseData(t, e, r),
        this.initHierarchy();
        var i = PropertyFactory.getProp;
        if (this.pe = i(this, t.pe, 0, 0, this),
        t.ks.p.s ? (this.px = i(this, t.ks.p.x, 1, 0, this),
        this.py = i(this, t.ks.p.y, 1, 0, this),
        this.pz = i(this, t.ks.p.z, 1, 0, this)) : this.p = i(this, t.ks.p, 1, 0, this),
        t.ks.a && (this.a = i(this, t.ks.a, 1, 0, this)),
        t.ks.or.k.length && t.ks.or.k[0].to) {
            var n, s = t.ks.or.k.length;
            for (n = 0; n < s; n += 1)
                t.ks.or.k[n].to = null,
                t.ks.or.k[n].ti = null
        }
        this.or = i(this, t.ks.or, 1, degToRads, this),
        this.or.sh = !0,
        this.rx = i(this, t.ks.rx, 0, degToRads, this),
        this.ry = i(this, t.ks.ry, 0, degToRads, this),
        this.rz = i(this, t.ks.rz, 0, degToRads, this),
        this.mat = new Matrix,
        this._prevMat = new Matrix,
        this._isFirstFrame = !0,
        this.finalTransform = {
            mProp: this
        }
    }
    function HImageElement(t, e, r) {
        this.assetData = e.getAssetData(t.refId),
        this.initElement(t, e, r)
    }
    function HybridRendererBase(t, e) {
        this.animationItem = t,
        this.layers = null,
        this.renderedFrame = -1,
        this.renderConfig = {
            className: e && e.className || "",
            imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
            hideOnTransparent: !(e && !1 === e.hideOnTransparent),
            filterSize: {
                width: e && e.filterSize && e.filterSize.width || "400%",
                height: e && e.filterSize && e.filterSize.height || "400%",
                x: e && e.filterSize && e.filterSize.x || "-100%",
                y: e && e.filterSize && e.filterSize.y || "-100%"
            }
        },
        this.globalData = {
            _mdf: !1,
            frameNum: -1,
            renderConfig: this.renderConfig
        },
        this.pendingElements = [],
        this.elements = [],
        this.threeDElements = [],
        this.destroyed = !1,
        this.camera = null,
        this.supports3d = !0,
        this.rendererType = "html"
    }
    function HCompElement(t, e, r) {
        this.layers = t.layers,
        this.supports3d = !t.hasMask,
        this.completeLayers = !1,
        this.pendingElements = [],
        this.elements = this.layers ? createSizedArray(this.layers.length) : [],
        this.initElement(t, e, r),
        this.tm = t.tm ? PropertyFactory.getProp(this, t.tm, 0, e.frameRate, this) : {
            _placeholder: !0
        }
    }
    function HybridRenderer(t, e) {
        this.animationItem = t,
        this.layers = null,
        this.renderedFrame = -1,
        this.renderConfig = {
            className: e && e.className || "",
            imagePreserveAspectRatio: e && e.imagePreserveAspectRatio || "xMidYMid slice",
            hideOnTransparent: !(e && !1 === e.hideOnTransparent),
            filterSize: {
                width: e && e.filterSize && e.filterSize.width || "400%",
                height: e && e.filterSize && e.filterSize.height || "400%",
                x: e && e.filterSize && e.filterSize.x || "-100%",
                y: e && e.filterSize && e.filterSize.y || "-100%"
            },
            runExpressions: !e || void 0 === e.runExpressions || e.runExpressions
        },
        this.globalData = {
            _mdf: !1,
            frameNum: -1,
            renderConfig: this.renderConfig
        },
        this.pendingElements = [],
        this.elements = [],
        this.threeDElements = [],
        this.destroyed = !1,
        this.camera = null,
        this.supports3d = !0,
        this.rendererType = "html"
    }
    function _typeof$2(t) {
        return _typeof$2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        }
        : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }
        ,
        _typeof$2(t)
    }
    function getInterface(t) {
        return interfaces[t] || null
    }
    function _typeof$1(t) {
        return _typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        }
        : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }
        ,
        _typeof$1(t)
    }
    function seedRandom(t, e) {
        function r(t) {
            var e, r = t.length, i = this, n = 0, s = i.i = i.j = 0, a = i.S = [];
            for (r || (t = [r++]); n < h; )
                a[n] = n++;
            for (n = 0; n < h; n++)
                a[n] = a[s = u & s + t[n % r] + (e = a[n])],
                a[s] = e;
            i.g = function(t) {
                for (var e, r = 0, n = i.i, s = i.j, a = i.S; t--; )
                    e = a[n = u & n + 1],
                    r = r * h + a[u & (a[n] = a[s = u & s + e]) + (a[s] = e)];
                return i.i = n,
                i.j = s,
                r
            }
        }
        function i(t, e) {
            return e.i = t.i,
            e.j = t.j,
            e.S = t.S.slice(),
            e
        }
        function n(t, e) {
            var r, i = [], s = _typeof$1(t);
            if (e && "object" == s)
                for (r in t)
                    try {
                        i.push(n(t[r], e - 1))
                    } catch (t) {}
            return i.length ? i : "string" == s ? t : t + "\0"
        }
        function s(t, e) {
            for (var r, i = t + "", n = 0; n < i.length; )
                e[u & n] = u & (r ^= 19 * e[u & n]) + i.charCodeAt(n++);
            return a(e)
        }
        function a(t) {
            return String.fromCharCode.apply(0, t)
        }
        var o, l = this, h = 256, p = e.pow(h, 6), c = e.pow(2, 52), f = 2 * c, u = 255;
        e.seedrandom = function(o, u, d) {
            var m = []
              , g = s(n((u = !0 === u ? {
                entropy: !0
            } : u || {}).entropy ? [o, a(t)] : null === o ? function() {
                try {
                    var e = new Uint8Array(h);
                    return (l.crypto || l.msCrypto).getRandomValues(e),
                    a(e)
                } catch (e) {
                    var r = l.navigator
                      , i = r && r.plugins;
                    return [+new Date, l, i, l.screen, a(t)]
                }
            }() : o, 3), m)
              , y = new r(m)
              , v = function() {
                for (var t = y.g(6), e = p, r = 0; t < c; )
                    t = (t + r) * h,
                    e *= h,
                    r = y.g(1);
                for (; t >= f; )
                    t /= 2,
                    e /= 2,
                    r >>>= 1;
                return (t + r) / e
            };
            return v.int32 = function() {
                return 0 | y.g(4)
            }
            ,
            v.quick = function() {
                return y.g(4) / 4294967296
            }
            ,
            v.double = v,
            s(a(y.S), t),
            (u.pass || d || function(t, r, n, s) {
                return s && (s.S && i(s, y),
                t.state = function() {
                    return i(y, {})
                }
                ),
                n ? (e.random = t,
                r) : t
            }
            )(v, g, "global"in u ? u.global : this == e, u.state)
        }
        ,
        s(e.random(), t)
    }
    function initialize$2(t) {
        seedRandom([], t)
    }
    function _typeof(t) {
        return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
            return typeof t
        }
        : function(t) {
            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }
        ,
        _typeof(t)
    }
    function addPropertyDecorator() {
        function t(t, e, r) {
            if (!this.k || !this.keyframes)
                return this.pv;
            t = t ? t.toLowerCase() : "";
            var i, n, s, a, o, l = this.comp.renderedFrame, h = this.keyframes, p = h[h.length - 1].t;
            if (l <= p)
                return this.pv;
            if (r ? n = p - (i = e ? Math.abs(p - this.elem.comp.globalData.frameRate * e) : Math.max(0, p - this.elem.data.ip)) : ((!e || e > h.length - 1) && (e = h.length - 1),
            i = p - (n = h[h.length - 1 - e].t)),
            "pingpong" === t) {
                if (Math.floor((l - n) / i) % 2 != 0)
                    return this.getValueAtTime((i - (l - n) % i + n) / this.comp.globalData.frameRate, 0)
            } else {
                if ("offset" === t) {
                    var c = this.getValueAtTime(n / this.comp.globalData.frameRate, 0)
                      , f = this.getValueAtTime(p / this.comp.globalData.frameRate, 0)
                      , u = this.getValueAtTime(((l - n) % i + n) / this.comp.globalData.frameRate, 0)
                      , d = Math.floor((l - n) / i);
                    if (this.pv.length) {
                        for (a = (o = new Array(c.length)).length,
                        s = 0; s < a; s += 1)
                            o[s] = (f[s] - c[s]) * d + u[s];
                        return o
                    }
                    return (f - c) * d + u
                }
                if ("continue" === t) {
                    var m = this.getValueAtTime(p / this.comp.globalData.frameRate, 0)
                      , g = this.getValueAtTime((p - .001) / this.comp.globalData.frameRate, 0);
                    if (this.pv.length) {
                        for (a = (o = new Array(m.length)).length,
                        s = 0; s < a; s += 1)
                            o[s] = m[s] + (m[s] - g[s]) * ((l - p) / this.comp.globalData.frameRate) / 5e-4;
                        return o
                    }
                    return m + (l - p) / .001 * (m - g)
                }
            }
            return this.getValueAtTime(((l - n) % i + n) / this.comp.globalData.frameRate, 0)
        }
        function e(t, e, r) {
            if (!this.k)
                return this.pv;
            t = t ? t.toLowerCase() : "";
            var i, n, s, a, o, l = this.comp.renderedFrame, h = this.keyframes, p = h[0].t;
            if (l >= p)
                return this.pv;
            if (r ? n = p + (i = e ? Math.abs(this.elem.comp.globalData.frameRate * e) : Math.max(0, this.elem.data.op - p)) : ((!e || e > h.length - 1) && (e = h.length - 1),
            i = (n = h[e].t) - p),
            "pingpong" === t) {
                if (Math.floor((p - l) / i) % 2 == 0)
                    return this.getValueAtTime(((p - l) % i + p) / this.comp.globalData.frameRate, 0)
            } else {
                if ("offset" === t) {
                    var c = this.getValueAtTime(p / this.comp.globalData.frameRate, 0)
                      , f = this.getValueAtTime(n / this.comp.globalData.frameRate, 0)
                      , u = this.getValueAtTime((i - (p - l) % i + p) / this.comp.globalData.frameRate, 0)
                      , d = Math.floor((p - l) / i) + 1;
                    if (this.pv.length) {
                        for (a = (o = new Array(c.length)).length,
                        s = 0; s < a; s += 1)
                            o[s] = u[s] - (f[s] - c[s]) * d;
                        return o
                    }
                    return u - (f - c) * d
                }
                if ("continue" === t) {
                    var m = this.getValueAtTime(p / this.comp.globalData.frameRate, 0)
                      , g = this.getValueAtTime((p + .001) / this.comp.globalData.frameRate, 0);
                    if (this.pv.length) {
                        for (a = (o = new Array(m.length)).length,
                        s = 0; s < a; s += 1)
                            o[s] = m[s] + (m[s] - g[s]) * (p - l) / .001;
                        return o
                    }
                    return m + (m - g) * (p - l) / .001
                }
            }
            return this.getValueAtTime((i - ((p - l) % i + p)) / this.comp.globalData.frameRate, 0)
        }
        function r(t, e) {
            if (!this.k)
                return this.pv;
            if (t = .5 * (t || .4),
            (e = Math.floor(e || 5)) <= 1)
                return this.pv;
            var r, i, n = this.comp.renderedFrame / this.comp.globalData.frameRate, s = n - t, a = e > 1 ? (n + t - s) / (e - 1) : 1, o = 0, l = 0;
            for (r = this.pv.length ? createTypedArray("float32", this.pv.length) : 0; o < e; ) {
                if (i = this.getValueAtTime(s + o * a),
                this.pv.length)
                    for (l = 0; l < this.pv.length; l += 1)
                        r[l] += i[l];
                else
                    r += i;
                o += 1
            }
            if (this.pv.length)
                for (l = 0; l < this.pv.length; l += 1)
                    r[l] /= e;
            else
                r /= e;
            return r
        }
        function i(t) {
            this._transformCachingAtTime || (this._transformCachingAtTime = {
                v: new Matrix
            });
            var e = this._transformCachingAtTime.v;
            if (e.cloneFromProps(this.pre.props),
            this.appliedTransformations < 1) {
                var r = this.a.getValueAtTime(t);
                e.translate(-r[0] * this.a.mult, -r[1] * this.a.mult, r[2] * this.a.mult)
            }
            if (this.appliedTransformations < 2) {
                var i = this.s.getValueAtTime(t);
                e.scale(i[0] * this.s.mult, i[1] * this.s.mult, i[2] * this.s.mult)
            }
            if (this.sk && this.appliedTransformations < 3) {
                var n = this.sk.getValueAtTime(t)
                  , s = this.sa.getValueAtTime(t);
                e.skewFromAxis(-n * this.sk.mult, s * this.sa.mult)
            }
            if (this.r && this.appliedTransformations < 4) {
                var a = this.r.getValueAtTime(t);
                e.rotate(-a * this.r.mult)
            } else if (!this.r && this.appliedTransformations < 4) {
                var o = this.rz.getValueAtTime(t)
                  , l = this.ry.getValueAtTime(t)
                  , h = this.rx.getValueAtTime(t)
                  , p = this.or.getValueAtTime(t);
                e.rotateZ(-o * this.rz.mult).rotateY(l * this.ry.mult).rotateX(h * this.rx.mult).rotateZ(-p[2] * this.or.mult).rotateY(p[1] * this.or.mult).rotateX(p[0] * this.or.mult)
            }
            if (this.data.p && this.data.p.s) {
                var c = this.px.getValueAtTime(t)
                  , f = this.py.getValueAtTime(t);
                if (this.data.p.z) {
                    var u = this.pz.getValueAtTime(t);
                    e.translate(c * this.px.mult, f * this.py.mult, -u * this.pz.mult)
                } else
                    e.translate(c * this.px.mult, f * this.py.mult, 0)
            } else {
                var d = this.p.getValueAtTime(t);
                e.translate(d[0] * this.p.mult, d[1] * this.p.mult, -d[2] * this.p.mult)
            }
            return e
        }
        function n() {
            return this.v.clone(new Matrix)
        }
        function s() {}
        var a = TransformPropertyFactory.getTransformProperty;
        TransformPropertyFactory.getTransformProperty = function(t, e, r) {
            var s = a(t, e, r);
            return s.dynamicProperties.length ? s.getValueAtTime = i.bind(s) : s.getValueAtTime = n.bind(s),
            s.setGroupProperty = expressionHelpers.setGroupProperty,
            s
        }
        ;
        var o = PropertyFactory.getProp;
        PropertyFactory.getProp = function(i, n, s, a, l) {
            var h = o(i, n, s, a, l);
            h.kf ? h.getValueAtTime = expressionHelpers.getValueAtTime.bind(h) : h.getValueAtTime = expressionHelpers.getStaticValueAtTime.bind(h),
            h.setGroupProperty = expressionHelpers.setGroupProperty,
            h.loopOut = t,
            h.loopIn = e,
            h.smooth = r,
            h.getVelocityAtTime = expressionHelpers.getVelocityAtTime.bind(h),
            h.getSpeedAtTime = expressionHelpers.getSpeedAtTime.bind(h),
            h.numKeys = 1 === n.a ? n.k.length : 0,
            h.propertyIndex = n.ix;
            var p = 0;
            return 0 !== s && (p = createTypedArray("float32", 1 === n.a ? n.k[0].s.length : n.k.length)),
            h._cachingAtTime = {
                lastFrame: initialDefaultFrame,
                lastIndex: 0,
                value: p
            },
            expressionHelpers.searchExpressions(i, n, h),
            h.k && l.addDynamicProperty(h),
            h
        }
        ;
        var l = ShapePropertyFactory.getConstructorFunction()
          , h = ShapePropertyFactory.getKeyframedConstructorFunction();
        s.prototype = {
            vertices: function(t, e) {
                this.k && this.getValue();
                var r, i = this.v;
                void 0 !== e && (i = this.getValueAtTime(e, 0));
                var n = i._length
                  , s = i[t]
                  , a = i.v
                  , o = createSizedArray(n);
                for (r = 0; r < n; r += 1)
                    o[r] = "i" === t || "o" === t ? [s[r][0] - a[r][0], s[r][1] - a[r][1]] : [s[r][0], s[r][1]];
                return o
            },
            points: function(t) {
                return this.vertices("v", t)
            },
            inTangents: function(t) {
                return this.vertices("i", t)
            },
            outTangents: function(t) {
                return this.vertices("o", t)
            },
            isClosed: function() {
                return this.v.c
            },
            pointOnPath: function(t, e) {
                var r = this.v;
                void 0 !== e && (r = this.getValueAtTime(e, 0)),
                this._segmentsLength || (this._segmentsLength = bez.getSegmentsLength(r));
                for (var i, n = this._segmentsLength, s = n.lengths, a = n.totalLength * t, o = 0, l = s.length, h = 0; o < l; ) {
                    if (h + s[o].addedLength > a) {
                        var p = o
                          , c = r.c && o === l - 1 ? 0 : o + 1
                          , f = (a - h) / s[o].addedLength;
                        i = bez.getPointInSegment(r.v[p], r.v[c], r.o[p], r.i[c], f, s[o]);
                        break
                    }
                    h += s[o].addedLength,
                    o += 1
                }
                return i || (i = r.c ? [r.v[0][0], r.v[0][1]] : [r.v[r._length - 1][0], r.v[r._length - 1][1]]),
                i
            },
            vectorOnPath: function(t, e, r) {
                1 == t ? t = this.v.c : 0 == t && (t = .999);
                var i = this.pointOnPath(t, e)
                  , n = this.pointOnPath(t + .001, e)
                  , s = n[0] - i[0]
                  , a = n[1] - i[1]
                  , o = Math.sqrt(Math.pow(s, 2) + Math.pow(a, 2));
                return 0 === o ? [0, 0] : "tangent" === r ? [s / o, a / o] : [-a / o, s / o]
            },
            tangentOnPath: function(t, e) {
                return this.vectorOnPath(t, e, "tangent")
            },
            normalOnPath: function(t, e) {
                return this.vectorOnPath(t, e, "normal")
            },
            setGroupProperty: expressionHelpers.setGroupProperty,
            getValueAtTime: expressionHelpers.getStaticValueAtTime
        },
        extendPrototype([s], l),
        extendPrototype([s], h),
        h.prototype.getValueAtTime = function(t) {
            return this._cachingAtTime || (this._cachingAtTime = {
                shapeValue: shapePool.clone(this.pv),
                lastIndex: 0,
                lastTime: initialDefaultFrame
            }),
            t *= this.elem.globalData.frameRate,
            (t -= this.offsetTime) !== this._cachingAtTime.lastTime && (this._cachingAtTime.lastIndex = this._cachingAtTime.lastTime < t ? this._caching.lastIndex : 0,
            this._cachingAtTime.lastTime = t,
            this.interpolateShape(t, this._cachingAtTime.shapeValue, this._cachingAtTime)),
            this._cachingAtTime.shapeValue
        }
        ,
        h.prototype.initiateExpression = ExpressionManager.initiateExpression;
        var p = ShapePropertyFactory.getShapeProp;
        ShapePropertyFactory.getShapeProp = function(t, e, r, i, n) {
            var s = p(t, e, r, i, n);
            return s.propertyIndex = e.ix,
            s.lock = !1,
            3 === r ? expressionHelpers.searchExpressions(t, e.pt, s) : 4 === r && expressionHelpers.searchExpressions(t, e.ks, s),
            s.k && t.addDynamicProperty(s),
            s
        }
    }
    function initialize$1() {
        addPropertyDecorator()
    }
    function addDecorator() {
        TextProperty.prototype.getExpressionValue = function(t, e) {
            var r = this.calculateExpression(e);
            if (t.t !== r) {
                var i = {};
                return this.copyData(i, t),
                i.t = r.toString(),
                i.__complete = !1,
                i
            }
            return t
        }
        ,
        TextProperty.prototype.searchProperty = function() {
            var t = this.searchKeyframes()
              , e = this.searchExpressions();
            return this.kf = t || e,
            this.kf
        }
        ,
        TextProperty.prototype.searchExpressions = function() {
            return this.data.d.x ? (this.calculateExpression = ExpressionManager.initiateExpression.bind(this)(this.elem, this.data.d, this),
            this.addEffect(this.getExpressionValue.bind(this)),
            !0) : null
        }
    }
    function initialize() {
        addDecorator()
    }
    function SVGComposableEffect() {}
    function SVGTintFilter(t, e, r, i, n) {
        this.filterManager = e;
        var s = createNS("feColorMatrix");
        s.setAttribute("type", "matrix"),
        s.setAttribute("color-interpolation-filters", "linearRGB"),
        s.setAttribute("values", linearFilterValue + " 1 0"),
        this.linearFilter = s,
        s.setAttribute("result", i + "_tint_1"),
        t.appendChild(s),
        (s = createNS("feColorMatrix")).setAttribute("type", "matrix"),
        s.setAttribute("color-interpolation-filters", "sRGB"),
        s.setAttribute("values", "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"),
        s.setAttribute("result", i + "_tint_2"),
        t.appendChild(s),
        this.matrixFilter = s;
        var a = this.createMergeNode(i, [n, i + "_tint_1", i + "_tint_2"]);
        t.appendChild(a)
    }
    function SVGFillFilter(t, e, r, i) {
        this.filterManager = e;
        var n = createNS("feColorMatrix");
        n.setAttribute("type", "matrix"),
        n.setAttribute("color-interpolation-filters", "sRGB"),
        n.setAttribute("values", "1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"),
        n.setAttribute("result", i),
        t.appendChild(n),
        this.matrixFilter = n
    }
    function SVGStrokeEffect(t, e, r) {
        this.initialized = !1,
        this.filterManager = e,
        this.elem = r,
        this.paths = []
    }
    function SVGTritoneFilter(t, e, r, i) {
        this.filterManager = e;
        var n = createNS("feColorMatrix");
        n.setAttribute("type", "matrix"),
        n.setAttribute("color-interpolation-filters", "linearRGB"),
        n.setAttribute("values", "0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0 1 0"),
        t.appendChild(n);
        var s = createNS("feComponentTransfer");
        s.setAttribute("color-interpolation-filters", "sRGB"),
        s.setAttribute("result", i),
        this.matrixFilter = s;
        var a = createNS("feFuncR");
        a.setAttribute("type", "table"),
        s.appendChild(a),
        this.feFuncR = a;
        var o = createNS("feFuncG");
        o.setAttribute("type", "table"),
        s.appendChild(o),
        this.feFuncG = o;
        var l = createNS("feFuncB");
        l.setAttribute("type", "table"),
        s.appendChild(l),
        this.feFuncB = l,
        t.appendChild(s)
    }
    function SVGProLevelsFilter(t, e, r, i) {
        this.filterManager = e;
        var n = this.filterManager.effectElements
          , s = createNS("feComponentTransfer");
        (n[10].p.k || 0 !== n[10].p.v || n[11].p.k || 1 !== n[11].p.v || n[12].p.k || 1 !== n[12].p.v || n[13].p.k || 0 !== n[13].p.v || n[14].p.k || 1 !== n[14].p.v) && (this.feFuncR = this.createFeFunc("feFuncR", s)),
        (n[17].p.k || 0 !== n[17].p.v || n[18].p.k || 1 !== n[18].p.v || n[19].p.k || 1 !== n[19].p.v || n[20].p.k || 0 !== n[20].p.v || n[21].p.k || 1 !== n[21].p.v) && (this.feFuncG = this.createFeFunc("feFuncG", s)),
        (n[24].p.k || 0 !== n[24].p.v || n[25].p.k || 1 !== n[25].p.v || n[26].p.k || 1 !== n[26].p.v || n[27].p.k || 0 !== n[27].p.v || n[28].p.k || 1 !== n[28].p.v) && (this.feFuncB = this.createFeFunc("feFuncB", s)),
        (n[31].p.k || 0 !== n[31].p.v || n[32].p.k || 1 !== n[32].p.v || n[33].p.k || 1 !== n[33].p.v || n[34].p.k || 0 !== n[34].p.v || n[35].p.k || 1 !== n[35].p.v) && (this.feFuncA = this.createFeFunc("feFuncA", s)),
        (this.feFuncR || this.feFuncG || this.feFuncB || this.feFuncA) && (s.setAttribute("color-interpolation-filters", "sRGB"),
        t.appendChild(s)),
        (n[3].p.k || 0 !== n[3].p.v || n[4].p.k || 1 !== n[4].p.v || n[5].p.k || 1 !== n[5].p.v || n[6].p.k || 0 !== n[6].p.v || n[7].p.k || 1 !== n[7].p.v) && ((s = createNS("feComponentTransfer")).setAttribute("color-interpolation-filters", "sRGB"),
        s.setAttribute("result", i),
        t.appendChild(s),
        this.feFuncRComposed = this.createFeFunc("feFuncR", s),
        this.feFuncGComposed = this.createFeFunc("feFuncG", s),
        this.feFuncBComposed = this.createFeFunc("feFuncB", s))
    }
    function SVGDropShadowEffect(t, e, r, i, n) {
        var s = e.container.globalData.renderConfig.filterSize
          , a = e.data.fs || s;
        t.setAttribute("x", a.x || s.x),
        t.setAttribute("y", a.y || s.y),
        t.setAttribute("width", a.width || s.width),
        t.setAttribute("height", a.height || s.height),
        this.filterManager = e;
        var o = createNS("feGaussianBlur");
        o.setAttribute("in", "SourceAlpha"),
        o.setAttribute("result", i + "_drop_shadow_1"),
        o.setAttribute("stdDeviation", "0"),
        this.feGaussianBlur = o,
        t.appendChild(o);
        var l = createNS("feOffset");
        l.setAttribute("dx", "25"),
        l.setAttribute("dy", "0"),
        l.setAttribute("in", i + "_drop_shadow_1"),
        l.setAttribute("result", i + "_drop_shadow_2"),
        this.feOffset = l,
        t.appendChild(l);
        var h = createNS("feFlood");
        h.setAttribute("flood-color", "#00ff00"),
        h.setAttribute("flood-opacity", "1"),
        h.setAttribute("result", i + "_drop_shadow_3"),
        this.feFlood = h,
        t.appendChild(h);
        var p = createNS("feComposite");
        p.setAttribute("in", i + "_drop_shadow_3"),
        p.setAttribute("in2", i + "_drop_shadow_2"),
        p.setAttribute("operator", "in"),
        p.setAttribute("result", i + "_drop_shadow_4"),
        t.appendChild(p);
        var c = this.createMergeNode(i, [i + "_drop_shadow_4", n]);
        t.appendChild(c)
    }
    function SVGMatte3Effect(t, e, r) {
        this.initialized = !1,
        this.filterManager = e,
        this.filterElem = t,
        this.elem = r,
        r.matteElement = createNS("g"),
        r.matteElement.appendChild(r.layerElement),
        r.matteElement.appendChild(r.transformedElement),
        r.baseElement = r.matteElement
    }
    function SVGGaussianBlurEffect(t, e, r, i) {
        t.setAttribute("x", "-100%"),
        t.setAttribute("y", "-100%"),
        t.setAttribute("width", "300%"),
        t.setAttribute("height", "300%"),
        this.filterManager = e;
        var n = createNS("feGaussianBlur");
        n.setAttribute("result", i),
        t.appendChild(n),
        this.feGaussianBlur = n
    }
    var svgNS = "http://www.w3.org/2000/svg"
      , locationHref = ""
      , _useWebWorker = !1
      , initialDefaultFrame = -999999
      , setWebWorker = function(t) {
        _useWebWorker = !!t
    }
      , getWebWorker = function() {
        return _useWebWorker
    }
      , setLocationHref = function(t) {
        locationHref = t
    }
      , getLocationHref = function() {
        return locationHref
    }
      , audioControllerFactory = function() {
        function t(t) {
            this.audios = [],
            this.audioFactory = t,
            this._volume = 1,
            this._isMuted = !1
        }
        return t.prototype = {
            addAudio: function(t) {
                this.audios.push(t)
            },
            pause: function() {
                var t, e = this.audios.length;
                for (t = 0; t < e; t += 1)
                    this.audios[t].pause()
            },
            resume: function() {
                var t, e = this.audios.length;
                for (t = 0; t < e; t += 1)
                    this.audios[t].resume()
            },
            setRate: function(t) {
                var e, r = this.audios.length;
                for (e = 0; e < r; e += 1)
                    this.audios[e].setRate(t)
            },
            createAudio: function(t) {
                return this.audioFactory ? this.audioFactory(t) : window.Howl ? new window.Howl({
                    src: [t]
                }) : {
                    isPlaying: !1,
                    play: function() {
                        this.isPlaying = !0
                    },
                    seek: function() {
                        this.isPlaying = !1
                    },
                    playing: function() {},
                    rate: function() {},
                    setVolume: function() {}
                }
            },
            setAudioFactory: function(t) {
                this.audioFactory = t
            },
            setVolume: function(t) {
                this._volume = t,
                this._updateVolume()
            },
            mute: function() {
                this._isMuted = !0,
                this._updateVolume()
            },
            unmute: function() {
                this._isMuted = !1,
                this._updateVolume()
            },
            getVolume: function() {
                return this._volume
            },
            _updateVolume: function() {
                var t, e = this.audios.length;
                for (t = 0; t < e; t += 1)
                    this.audios[t].volume(this._volume * (this._isMuted ? 0 : 1))
            }
        },
        function() {
            return new t
        }
    }()
      , createTypedArray = function() {
        function t(t, e) {
            var r, i = 0, n = [];
            switch (t) {
            case "int16":
            case "uint8c":
                r = 1;
                break;
            default:
                r = 1.1
            }
            for (i = 0; i < e; i += 1)
                n.push(r);
            return n
        }
        return "function" == typeof Uint8ClampedArray && "function" == typeof Float32Array ? function(e, r) {
            return "float32" === e ? new Float32Array(r) : "int16" === e ? new Int16Array(r) : "uint8c" === e ? new Uint8ClampedArray(r) : t(e, r)
        }
        : t
    }()
      , subframeEnabled = !0
      , expressionsPlugin = null
      , expressionsInterfaces = null
      , idPrefix$1 = ""
      , isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      , _shouldRoundValues = !1
      , bmPow = Math.pow
      , bmSqrt = Math.sqrt
      , bmFloor = Math.floor
      , bmMax = Math.max
      , bmMin = Math.min
      , BMMath = {};
    !function() {
        var t, e = ["abs", "acos", "acosh", "asin", "asinh", "atan", "atanh", "atan2", "ceil", "cbrt", "expm1", "clz32", "cos", "cosh", "exp", "floor", "fround", "hypot", "imul", "log", "log1p", "log2", "log10", "max", "min", "pow", "random", "round", "sign", "sin", "sinh", "sqrt", "tan", "tanh", "trunc", "E", "LN10", "LN2", "LOG10E", "LOG2E", "PI", "SQRT1_2", "SQRT2"], r = e.length;
        for (t = 0; t < r; t += 1)
            BMMath[e[t]] = Math[e[t]]
    }(),
    BMMath.random = Math.random,
    BMMath.abs = function(t) {
        if ("object" === _typeof$6(t) && t.length) {
            var e, r = createSizedArray(t.length), i = t.length;
            for (e = 0; e < i; e += 1)
                r[e] = Math.abs(t[e]);
            return r
        }
        return Math.abs(t)
    }
    ;
    var defaultCurveSegments = 150, degToRads = Math.PI / 180, roundCorner = .5519, createElementID = (_count = 0,
    function() {
        return idPrefix$1 + "__lottie_element_" + (_count += 1)
    }
    ), _count, rgbToHex = function() {
        var t, e, r = [];
        for (t = 0; t < 256; t += 1)
            e = t.toString(16),
            r[t] = 1 === e.length ? "0" + e : e;
        return function(t, e, i) {
            return t < 0 && (t = 0),
            e < 0 && (e = 0),
            i < 0 && (i = 0),
            "#" + r[t] + r[e] + r[i]
        }
    }(), setSubframeEnabled = function(t) {
        subframeEnabled = !!t
    }, getSubframeEnabled = function() {
        return subframeEnabled
    }, setExpressionsPlugin = function(t) {
        expressionsPlugin = t
    }, getExpressionsPlugin = function() {
        return expressionsPlugin
    }, setExpressionInterfaces = function(t) {
        expressionsInterfaces = t
    }, getExpressionInterfaces = function() {
        return expressionsInterfaces
    }, setDefaultCurveSegments = function(t) {
        defaultCurveSegments = t
    }, getDefaultCurveSegments = function() {
        return defaultCurveSegments
    }, setIdPrefix = function(t) {
        idPrefix$1 = t
    }, getIdPrefix = function() {
        return idPrefix$1
    }, dataManager = function() {
        function t() {
            i || (i = function(t) {
                if (window.Worker && window.Blob && getWebWorker()) {
                    var e = new Blob(["var _workerSelf = self; self.onmessage = ", t.toString()],{
                        type: "text/javascript"
                    })
                      , i = URL.createObjectURL(e);
                    return new Worker(i)
                }
                return r = t,
                a
            }((function(t) {
                if (o.dataManager || (o.dataManager = function() {
                    function t(n, a) {
                        var o, l, h, p, c, f, u = n.length;
                        for (l = 0; l < u; l += 1)
                            if ("ks"in (o = n[l]) && !o.completed) {
                                if (o.completed = !0,
                                o.hasMask) {
                                    var d = o.masksProperties;
                                    for (p = d.length,
                                    h = 0; h < p; h += 1)
                                        if (d[h].pt.k.i)
                                            i(d[h].pt.k);
                                        else
                                            for (f = d[h].pt.k.length,
                                            c = 0; c < f; c += 1)
                                                d[h].pt.k[c].s && i(d[h].pt.k[c].s[0]),
                                                d[h].pt.k[c].e && i(d[h].pt.k[c].e[0])
                                }
                                0 === o.ty ? (o.layers = e(o.refId, a),
                                t(o.layers, a)) : 4 === o.ty ? r(o.shapes) : 5 === o.ty && s(o)
                            }
                    }
                    function e(t, e) {
                        var r = function(t, e) {
                            for (var r = 0, i = e.length; r < i; ) {
                                if (e[r].id === t)
                                    return e[r];
                                r += 1
                            }
                            return null
                        }(t, e);
                        return r ? r.layers.__used ? JSON.parse(JSON.stringify(r.layers)) : (r.layers.__used = !0,
                        r.layers) : null
                    }
                    function r(t) {
                        var e, n, s;
                        for (e = t.length - 1; e >= 0; e -= 1)
                            if ("sh" === t[e].ty)
                                if (t[e].ks.k.i)
                                    i(t[e].ks.k);
                                else
                                    for (s = t[e].ks.k.length,
                                    n = 0; n < s; n += 1)
                                        t[e].ks.k[n].s && i(t[e].ks.k[n].s[0]),
                                        t[e].ks.k[n].e && i(t[e].ks.k[n].e[0]);
                            else
                                "gr" === t[e].ty && r(t[e].it)
                    }
                    function i(t) {
                        var e, r = t.i.length;
                        for (e = 0; e < r; e += 1)
                            t.i[e][0] += t.v[e][0],
                            t.i[e][1] += t.v[e][1],
                            t.o[e][0] += t.v[e][0],
                            t.o[e][1] += t.v[e][1]
                    }
                    function n(t, e) {
                        var r = e ? e.split(".") : [100, 100, 100];
                        return t[0] > r[0] || !(r[0] > t[0]) && (t[1] > r[1] || !(r[1] > t[1]) && (t[2] > r[2] || !(r[2] > t[2]) && null))
                    }
                    function s(t) {
                        0 === t.t.a.length && t.t.p
                    }
                    var a, o = function() {
                        function t(t) {
                            var e, r, i, n = t.length;
                            for (e = 0; e < n; e += 1)
                                5 === t[e].ty && (i = void 0,
                                i = (r = t[e]).t.d,
                                r.t.d = {
                                    k: [{
                                        s: i,
                                        t: 0
                                    }]
                                })
                        }
                        var e = [4, 4, 14];
                        return function(r) {
                            if (n(e, r.v) && (t(r.layers),
                            r.assets)) {
                                var i, s = r.assets.length;
                                for (i = 0; i < s; i += 1)
                                    r.assets[i].layers && t(r.assets[i].layers)
                            }
                        }
                    }(), l = (a = [4, 7, 99],
                    function(t) {
                        if (t.chars && !n(a, t.v)) {
                            var e, i = t.chars.length;
                            for (e = 0; e < i; e += 1) {
                                var s = t.chars[e];
                                s.data && s.data.shapes && (r(s.data.shapes),
                                s.data.ip = 0,
                                s.data.op = 99999,
                                s.data.st = 0,
                                s.data.sr = 1,
                                s.data.ks = {
                                    p: {
                                        k: [0, 0],
                                        a: 0
                                    },
                                    s: {
                                        k: [100, 100],
                                        a: 0
                                    },
                                    a: {
                                        k: [0, 0],
                                        a: 0
                                    },
                                    r: {
                                        k: 0,
                                        a: 0
                                    },
                                    o: {
                                        k: 100,
                                        a: 0
                                    }
                                },
                                t.chars[e].t || (s.data.shapes.push({
                                    ty: "no"
                                }),
                                s.data.shapes[0].it.push({
                                    p: {
                                        k: [0, 0],
                                        a: 0
                                    },
                                    s: {
                                        k: [100, 100],
                                        a: 0
                                    },
                                    a: {
                                        k: [0, 0],
                                        a: 0
                                    },
                                    r: {
                                        k: 0,
                                        a: 0
                                    },
                                    o: {
                                        k: 100,
                                        a: 0
                                    },
                                    sk: {
                                        k: 0,
                                        a: 0
                                    },
                                    sa: {
                                        k: 0,
                                        a: 0
                                    },
                                    ty: "tr"
                                })))
                            }
                        }
                    }
                    ), h = function() {
                        function t(t) {
                            var e, r, i = t.length;
                            for (e = 0; e < i; e += 1)
                                5 === t[e].ty && (r = void 0,
                                "number" == typeof (r = t[e].t.p).a && (r.a = {
                                    a: 0,
                                    k: r.a
                                }),
                                "number" == typeof r.p && (r.p = {
                                    a: 0,
                                    k: r.p
                                }),
                                "number" == typeof r.r && (r.r = {
                                    a: 0,
                                    k: r.r
                                }))
                        }
                        var e = [5, 7, 15];
                        return function(r) {
                            if (n(e, r.v) && (t(r.layers),
                            r.assets)) {
                                var i, s = r.assets.length;
                                for (i = 0; i < s; i += 1)
                                    r.assets[i].layers && t(r.assets[i].layers)
                            }
                        }
                    }(), p = function() {
                        function t(e) {
                            var r, i, n, s = e.length;
                            for (r = 0; r < s; r += 1)
                                if ("gr" === e[r].ty)
                                    t(e[r].it);
                                else if ("fl" === e[r].ty || "st" === e[r].ty)
                                    if (e[r].c.k && e[r].c.k[0].i)
                                        for (n = e[r].c.k.length,
                                        i = 0; i < n; i += 1)
                                            e[r].c.k[i].s && (e[r].c.k[i].s[0] /= 255,
                                            e[r].c.k[i].s[1] /= 255,
                                            e[r].c.k[i].s[2] /= 255,
                                            e[r].c.k[i].s[3] /= 255),
                                            e[r].c.k[i].e && (e[r].c.k[i].e[0] /= 255,
                                            e[r].c.k[i].e[1] /= 255,
                                            e[r].c.k[i].e[2] /= 255,
                                            e[r].c.k[i].e[3] /= 255);
                                    else
                                        e[r].c.k[0] /= 255,
                                        e[r].c.k[1] /= 255,
                                        e[r].c.k[2] /= 255,
                                        e[r].c.k[3] /= 255
                        }
                        function e(e) {
                            var r, i = e.length;
                            for (r = 0; r < i; r += 1)
                                4 === e[r].ty && t(e[r].shapes)
                        }
                        var r = [4, 1, 9];
                        return function(t) {
                            if (n(r, t.v) && (e(t.layers),
                            t.assets)) {
                                var i, s = t.assets.length;
                                for (i = 0; i < s; i += 1)
                                    t.assets[i].layers && e(t.assets[i].layers)
                            }
                        }
                    }(), c = function() {
                        function t(e) {
                            var r, i, n;
                            for (r = e.length - 1; r >= 0; r -= 1)
                                if ("sh" === e[r].ty)
                                    if (e[r].ks.k.i)
                                        e[r].ks.k.c = e[r].closed;
                                    else
                                        for (n = e[r].ks.k.length,
                                        i = 0; i < n; i += 1)
                                            e[r].ks.k[i].s && (e[r].ks.k[i].s[0].c = e[r].closed),
                                            e[r].ks.k[i].e && (e[r].ks.k[i].e[0].c = e[r].closed);
                                else
                                    "gr" === e[r].ty && t(e[r].it)
                        }
                        function e(e) {
                            var r, i, n, s, a, o, l = e.length;
                            for (i = 0; i < l; i += 1) {
                                if ((r = e[i]).hasMask) {
                                    var h = r.masksProperties;
                                    for (s = h.length,
                                    n = 0; n < s; n += 1)
                                        if (h[n].pt.k.i)
                                            h[n].pt.k.c = h[n].cl;
                                        else
                                            for (o = h[n].pt.k.length,
                                            a = 0; a < o; a += 1)
                                                h[n].pt.k[a].s && (h[n].pt.k[a].s[0].c = h[n].cl),
                                                h[n].pt.k[a].e && (h[n].pt.k[a].e[0].c = h[n].cl)
                                }
                                4 === r.ty && t(r.shapes)
                            }
                        }
                        var r = [4, 4, 18];
                        return function(t) {
                            if (n(r, t.v) && (e(t.layers),
                            t.assets)) {
                                var i, s = t.assets.length;
                                for (i = 0; i < s; i += 1)
                                    t.assets[i].layers && e(t.assets[i].layers)
                            }
                        }
                    }(), f = {
                        completeData: function(r) {
                            r.__complete || (p(r),
                            o(r),
                            l(r),
                            h(r),
                            c(r),
                            t(r.layers, r.assets),
                            function(r, i) {
                                if (r) {
                                    var n = 0
                                      , s = r.length;
                                    for (n = 0; n < s; n += 1)
                                        1 === r[n].t && (r[n].data.layers = e(r[n].data.refId, i),
                                        t(r[n].data.layers, i))
                                }
                            }(r.chars, r.assets),
                            r.__complete = !0)
                        }
                    };
                    return f.checkColors = p,
                    f.checkChars = l,
                    f.checkPathProperties = h,
                    f.checkShapes = c,
                    f.completeLayers = t,
                    f
                }()),
                o.assetLoader || (o.assetLoader = function() {
                    function t(t) {
                        var e = t.getResponseHeader("content-type");
                        return e && "json" === t.responseType && -1 !== e.indexOf("json") || t.response && "object" === _typeof$5(t.response) ? t.response : t.response && "string" == typeof t.response ? JSON.parse(t.response) : t.responseText ? JSON.parse(t.responseText) : null
                    }
                    return {
                        load: function(e, r, i, n) {
                            var s, a = new XMLHttpRequest;
                            try {
                                a.responseType = "json"
                            } catch (t) {}
                            a.onreadystatechange = function() {
                                if (4 === a.readyState)
                                    if (200 === a.status)
                                        s = t(a),
                                        i(s);
                                    else
                                        try {
                                            s = t(a),
                                            i(s)
                                        } catch (t) {
                                            n && n(t)
                                        }
                            }
                            ;
                            try {
                                a.open(["G", "E", "T"].join(""), e, !0)
                            } catch (t) {
                                a.open(["G", "E", "T"].join(""), r + "/" + e, !0)
                            }
                            a.send()
                        }
                    }
                }()),
                "loadAnimation" === t.data.type)
                    o.assetLoader.load(t.data.path, t.data.fullPath, (function(e) {
                        o.dataManager.completeData(e),
                        o.postMessage({
                            id: t.data.id,
                            payload: e,
                            status: "success"
                        })
                    }
                    ), (function() {
                        o.postMessage({
                            id: t.data.id,
                            status: "error"
                        })
                    }
                    ));
                else if ("complete" === t.data.type) {
                    var e = t.data.animation;
                    o.dataManager.completeData(e),
                    o.postMessage({
                        id: t.data.id,
                        payload: e,
                        status: "success"
                    })
                } else
                    "loadData" === t.data.type && o.assetLoader.load(t.data.path, t.data.fullPath, (function(e) {
                        o.postMessage({
                            id: t.data.id,
                            payload: e,
                            status: "success"
                        })
                    }
                    ), (function() {
                        o.postMessage({
                            id: t.data.id,
                            status: "error"
                        })
                    }
                    ))
            }
            )),
            i.onmessage = function(t) {
                var e = t.data
                  , r = e.id
                  , i = s[r];
                s[r] = null,
                "success" === e.status ? i.onComplete(e.payload) : i.onError && i.onError()
            }
            )
        }
        function e(t, e) {
            var r = "processId_" + (n += 1);
            return s[r] = {
                onComplete: t,
                onError: e
            },
            r
        }
        var r, i, n = 1, s = [], a = {
            onmessage: function() {},
            postMessage: function(t) {
                r({
                    data: t
                })
            }
        }, o = {
            postMessage: function(t) {
                a.onmessage({
                    data: t
                })
            }
        };
        return {
            loadAnimation: function(r, n, s) {
                t();
                var a = e(n, s);
                i.postMessage({
                    type: "loadAnimation",
                    path: r,
                    fullPath: window.location.origin + window.location.pathname,
                    id: a
                })
            },
            loadData: function(r, n, s) {
                t();
                var a = e(n, s);
                i.postMessage({
                    type: "loadData",
                    path: r,
                    fullPath: window.location.origin + window.location.pathname,
                    id: a
                })
            },
            completeAnimation: function(r, n, s) {
                t();
                var a = e(n, s);
                i.postMessage({
                    type: "complete",
                    animation: r,
                    id: a
                })
            }
        }
    }(), ImagePreloader = function() {
        function t() {
            this.loadedAssets += 1,
            this.loadedAssets === this.totalImages && this.loadedFootagesCount === this.totalFootages && this.imagesLoadedCb && this.imagesLoadedCb(null)
        }
        function e() {
            this.loadedFootagesCount += 1,
            this.loadedAssets === this.totalImages && this.loadedFootagesCount === this.totalFootages && this.imagesLoadedCb && this.imagesLoadedCb(null)
        }
        function r(t, e, r) {
            var i = "";
            if (t.e)
                i = t.p;
            else if (e) {
                var n = t.p;
                -1 !== n.indexOf("images/") && (n = n.split("/")[1]),
                i = e + n
            } else
                i = r,
                i += t.u ? t.u : "",
                i += t.p;
            return i
        }
        function i(t) {
            var e = 0
              , r = setInterval(function() {
                (t.getBBox().width || e > 500) && (this._imageLoaded(),
                clearInterval(r)),
                e += 1
            }
            .bind(this), 50)
        }
        function n(t) {
            var e = {
                assetData: t
            }
              , i = r(t, this.assetsPath, this.path);
            return dataManager.loadData(i, function(t) {
                e.img = t,
                this._footageLoaded()
            }
            .bind(this), function() {
                e.img = {},
                this._footageLoaded()
            }
            .bind(this)),
            e
        }
        function s() {
            this._imageLoaded = t.bind(this),
            this._footageLoaded = e.bind(this),
            this.testImageLoaded = i.bind(this),
            this.createFootageData = n.bind(this),
            this.assetsPath = "",
            this.path = "",
            this.totalImages = 0,
            this.totalFootages = 0,
            this.loadedAssets = 0,
            this.loadedFootagesCount = 0,
            this.imagesLoadedCb = null,
            this.images = []
        }
        var a = function() {
            var t = createTag("canvas");
            t.width = 1,
            t.height = 1;
            var e = t.getContext("2d");
            return e.fillStyle = "rgba(0,0,0,0)",
            e.fillRect(0, 0, 1, 1),
            t
        }();
        return s.prototype = {
            loadAssets: function(t, e) {
                var r;
                this.imagesLoadedCb = e;
                var i = t.length;
                for (r = 0; r < i; r += 1)
                    t[r].layers || (t[r].t && "seq" !== t[r].t ? 3 === t[r].t && (this.totalFootages += 1,
                    this.images.push(this.createFootageData(t[r]))) : (this.totalImages += 1,
                    this.images.push(this._createImageData(t[r]))))
            },
            setAssetsPath: function(t) {
                this.assetsPath = t || ""
            },
            setPath: function(t) {
                this.path = t || ""
            },
            loadedImages: function() {
                return this.totalImages === this.loadedAssets
            },
            loadedFootages: function() {
                return this.totalFootages === this.loadedFootagesCount
            },
            destroy: function() {
                this.imagesLoadedCb = null,
                this.images.length = 0
            },
            getAsset: function(t) {
                for (var e = 0, r = this.images.length; e < r; ) {
                    if (this.images[e].assetData === t)
                        return this.images[e].img;
                    e += 1
                }
                return null
            },
            createImgData: function(t) {
                var e = r(t, this.assetsPath, this.path)
                  , i = createTag("img");
                i.crossOrigin = "anonymous",
                i.addEventListener("load", this._imageLoaded, !1),
                i.addEventListener("error", function() {
                    n.img = a,
                    this._imageLoaded()
                }
                .bind(this), !1),
                i.src = e;
                var n = {
                    img: i,
                    assetData: t
                };
                return n
            },
            createImageData: function(t) {
                var e = r(t, this.assetsPath, this.path)
                  , i = createNS("image");
                isSafari ? this.testImageLoaded(i) : i.addEventListener("load", this._imageLoaded, !1),
                i.addEventListener("error", function() {
                    n.img = a,
                    this._imageLoaded()
                }
                .bind(this), !1),
                i.setAttributeNS("http://www.w3.org/1999/xlink", "href", e),
                this._elementHelper.append ? this._elementHelper.append(i) : this._elementHelper.appendChild(i);
                var n = {
                    img: i,
                    assetData: t
                };
                return n
            },
            imageLoaded: t,
            footageLoaded: e,
            setCacheType: function(t, e) {
                "svg" === t ? (this._elementHelper = e,
                this._createImageData = this.createImageData.bind(this)) : this._createImageData = this.createImgData.bind(this)
            }
        },
        s
    }();
    BaseEvent.prototype = {
        triggerEvent: function(t, e) {
            if (this._cbs[t])
                for (var r = this._cbs[t], i = 0; i < r.length; i += 1)
                    r[i](e)
        },
        addEventListener: function(t, e) {
            return this._cbs[t] || (this._cbs[t] = []),
            this._cbs[t].push(e),
            function() {
                this.removeEventListener(t, e)
            }
            .bind(this)
        },
        removeEventListener: function(t, e) {
            if (e) {
                if (this._cbs[t]) {
                    for (var r = 0, i = this._cbs[t].length; r < i; )
                        this._cbs[t][r] === e && (this._cbs[t].splice(r, 1),
                        r -= 1,
                        i -= 1),
                        r += 1;
                    this._cbs[t].length || (this._cbs[t] = null)
                }
            } else
                this._cbs[t] = null
        }
    };
    var markerParser = function() {
        function t(t) {
            for (var e, r = t.split("\r\n"), i = {}, n = 0, s = 0; s < r.length; s += 1)
                2 === (e = r[s].split(":")).length && (i[e[0]] = e[1].trim(),
                n += 1);
            if (0 === n)
                throw new Error;
            return i
        }
        return function(e) {
            for (var r = [], i = 0; i < e.length; i += 1) {
                var n = e[i]
                  , s = {
                    time: n.tm,
                    duration: n.dr
                };
                try {
                    s.payload = JSON.parse(e[i].cm)
                } catch (r) {
                    try {
                        s.payload = t(e[i].cm)
                    } catch (t) {
                        s.payload = {
                            name: e[i].cm
                        }
                    }
                }
                r.push(s)
            }
            return r
        }
    }()
      , ProjectInterface = function() {
        function t(t) {
            this.compositions.push(t)
        }
        return function() {
            function e(t) {
                for (var e = 0, r = this.compositions.length; e < r; ) {
                    if (this.compositions[e].data && this.compositions[e].data.nm === t)
                        return this.compositions[e].prepareFrame && this.compositions[e].data.xt && this.compositions[e].prepareFrame(this.currentFrame),
                        this.compositions[e].compInterface;
                    e += 1
                }
                return null
            }
            return e.compositions = [],
            e.currentFrame = 0,
            e.registerComposition = t,
            e
        }
    }()
      , renderers = {}
      , registerRenderer = function(t, e) {
        renderers[t] = e
    }
      , AnimationItem = function() {
        this._cbs = [],
        this.name = "",
        this.path = "",
        this.isLoaded = !1,
        this.currentFrame = 0,
        this.currentRawFrame = 0,
        this.firstFrame = 0,
        this.totalFrames = 0,
        this.frameRate = 0,
        this.frameMult = 0,
        this.playSpeed = 1,
        this.playDirection = 1,
        this.playCount = 0,
        this.animationData = {},
        this.assets = [],
        this.isPaused = !0,
        this.autoplay = !1,
        this.loop = !0,
        this.renderer = null,
        this.animationID = createElementID(),
        this.assetsPath = "",
        this.timeCompleted = 0,
        this.segmentPos = 0,
        this.isSubframeEnabled = getSubframeEnabled(),
        this.segments = [],
        this._idle = !0,
        this._completedLoop = !1,
        this.projectInterface = ProjectInterface(),
        this.imagePreloader = new ImagePreloader,
        this.audioController = audioControllerFactory(),
        this.markers = [],
        this.configAnimation = this.configAnimation.bind(this),
        this.onSetupError = this.onSetupError.bind(this),
        this.onSegmentComplete = this.onSegmentComplete.bind(this),
        this.drawnFrameEvent = new BMEnterFrameEvent("drawnFrame",0,0,0)
    };
    extendPrototype([BaseEvent], AnimationItem),
    AnimationItem.prototype.setParams = function(t) {
        (t.wrapper || t.container) && (this.wrapper = t.wrapper || t.container);
        var e = "svg";
        t.animType ? e = t.animType : t.renderer && (e = t.renderer);
        var r = getRenderer(e);
        this.renderer = new r(this,t.rendererSettings),
        this.imagePreloader.setCacheType(e, this.renderer.globalData.defs),
        this.renderer.setProjectInterface(this.projectInterface),
        this.animType = e,
        "" === t.loop || null === t.loop || void 0 === t.loop || !0 === t.loop ? this.loop = !0 : !1 === t.loop ? this.loop = !1 : this.loop = parseInt(t.loop, 10),
        this.autoplay = !("autoplay"in t) || t.autoplay,
        this.name = t.name ? t.name : "",
        this.autoloadSegments = !Object.prototype.hasOwnProperty.call(t, "autoloadSegments") || t.autoloadSegments,
        this.assetsPath = t.assetsPath,
        this.initialSegment = t.initialSegment,
        t.audioFactory && this.audioController.setAudioFactory(t.audioFactory),
        t.animationData ? this.setupAnimation(t.animationData) : t.path && (-1 !== t.path.lastIndexOf("\\") ? this.path = t.path.substr(0, t.path.lastIndexOf("\\") + 1) : this.path = t.path.substr(0, t.path.lastIndexOf("/") + 1),
        this.fileName = t.path.substr(t.path.lastIndexOf("/") + 1),
        this.fileName = this.fileName.substr(0, this.fileName.lastIndexOf(".json")),
        dataManager.loadAnimation(t.path, this.configAnimation, this.onSetupError))
    }
    ,
    AnimationItem.prototype.onSetupError = function() {
        this.trigger("data_failed")
    }
    ,
    AnimationItem.prototype.setupAnimation = function(t) {
        dataManager.completeAnimation(t, this.configAnimation)
    }
    ,
    AnimationItem.prototype.setData = function(t, e) {
        e && "object" !== _typeof$4(e) && (e = JSON.parse(e));
        var r = {
            wrapper: t,
            animationData: e
        }
          , i = t.attributes;
        r.path = i.getNamedItem("data-animation-path") ? i.getNamedItem("data-animation-path").value : i.getNamedItem("data-bm-path") ? i.getNamedItem("data-bm-path").value : i.getNamedItem("bm-path") ? i.getNamedItem("bm-path").value : "",
        r.animType = i.getNamedItem("data-anim-type") ? i.getNamedItem("data-anim-type").value : i.getNamedItem("data-bm-type") ? i.getNamedItem("data-bm-type").value : i.getNamedItem("bm-type") ? i.getNamedItem("bm-type").value : i.getNamedItem("data-bm-renderer") ? i.getNamedItem("data-bm-renderer").value : i.getNamedItem("bm-renderer") ? i.getNamedItem("bm-renderer").value : "canvas";
        var n = i.getNamedItem("data-anim-loop") ? i.getNamedItem("data-anim-loop").value : i.getNamedItem("data-bm-loop") ? i.getNamedItem("data-bm-loop").value : i.getNamedItem("bm-loop") ? i.getNamedItem("bm-loop").value : "";
        "false" === n ? r.loop = !1 : "true" === n ? r.loop = !0 : "" !== n && (r.loop = parseInt(n, 10));
        var s = i.getNamedItem("data-anim-autoplay") ? i.getNamedItem("data-anim-autoplay").value : i.getNamedItem("data-bm-autoplay") ? i.getNamedItem("data-bm-autoplay").value : !i.getNamedItem("bm-autoplay") || i.getNamedItem("bm-autoplay").value;
        r.autoplay = "false" !== s,
        r.name = i.getNamedItem("data-name") ? i.getNamedItem("data-name").value : i.getNamedItem("data-bm-name") ? i.getNamedItem("data-bm-name").value : i.getNamedItem("bm-name") ? i.getNamedItem("bm-name").value : "",
        "false" === (i.getNamedItem("data-anim-prerender") ? i.getNamedItem("data-anim-prerender").value : i.getNamedItem("data-bm-prerender") ? i.getNamedItem("data-bm-prerender").value : i.getNamedItem("bm-prerender") ? i.getNamedItem("bm-prerender").value : "") && (r.prerender = !1),
        this.setParams(r)
    }
    ,
    AnimationItem.prototype.includeLayers = function(t) {
        t.op > this.animationData.op && (this.animationData.op = t.op,
        this.totalFrames = Math.floor(t.op - this.animationData.ip));
        var e, r, i = this.animationData.layers, n = i.length, s = t.layers, a = s.length;
        for (r = 0; r < a; r += 1)
            for (e = 0; e < n; ) {
                if (i[e].id === s[r].id) {
                    i[e] = s[r];
                    break
                }
                e += 1
            }
        if ((t.chars || t.fonts) && (this.renderer.globalData.fontManager.addChars(t.chars),
        this.renderer.globalData.fontManager.addFonts(t.fonts, this.renderer.globalData.defs)),
        t.assets)
            for (n = t.assets.length,
            e = 0; e < n; e += 1)
                this.animationData.assets.push(t.assets[e]);
        this.animationData.__complete = !1,
        dataManager.completeAnimation(this.animationData, this.onSegmentComplete)
    }
    ,
    AnimationItem.prototype.onSegmentComplete = function(t) {
        this.animationData = t;
        var e = getExpressionsPlugin();
        e && e.initExpressions(this),
        this.loadNextSegment()
    }
    ,
    AnimationItem.prototype.loadNextSegment = function() {
        var t = this.animationData.segments;
        if (!t || 0 === t.length || !this.autoloadSegments)
            return this.trigger("data_ready"),
            void (this.timeCompleted = this.totalFrames);
        var e = t.shift();
        this.timeCompleted = e.time * this.frameRate;
        var r = this.path + this.fileName + "_" + this.segmentPos + ".json";
        this.segmentPos += 1,
        dataManager.loadData(r, this.includeLayers.bind(this), function() {
            this.trigger("data_failed")
        }
        .bind(this))
    }
    ,
    AnimationItem.prototype.loadSegments = function() {
        this.animationData.segments || (this.timeCompleted = this.totalFrames),
        this.loadNextSegment()
    }
    ,
    AnimationItem.prototype.imagesLoaded = function() {
        this.trigger("loaded_images"),
        this.checkLoaded()
    }
    ,
    AnimationItem.prototype.preloadImages = function() {
        this.imagePreloader.setAssetsPath(this.assetsPath),
        this.imagePreloader.setPath(this.path),
        this.imagePreloader.loadAssets(this.animationData.assets, this.imagesLoaded.bind(this))
    }
    ,
    AnimationItem.prototype.configAnimation = function(t) {
        if (this.renderer)
            try {
                this.animationData = t,
                this.initialSegment ? (this.totalFrames = Math.floor(this.initialSegment[1] - this.initialSegment[0]),
                this.firstFrame = Math.round(this.initialSegment[0])) : (this.totalFrames = Math.floor(this.animationData.op - this.animationData.ip),
                this.firstFrame = Math.round(this.animationData.ip)),
                this.renderer.configAnimation(t),
                t.assets || (t.assets = []),
                this.assets = this.animationData.assets,
                this.frameRate = this.animationData.fr,
                this.frameMult = this.animationData.fr / 1e3,
                this.renderer.searchExtraCompositions(t.assets),
                this.markers = markerParser(t.markers || []),
                this.trigger("config_ready"),
                this.preloadImages(),
                this.loadSegments(),
                this.updaFrameModifier(),
                this.waitForFontsLoaded(),
                this.isPaused && this.audioController.pause()
            } catch (t) {
                this.triggerConfigError(t)
            }
    }
    ,
    AnimationItem.prototype.waitForFontsLoaded = function() {
        this.renderer && (this.renderer.globalData.fontManager.isLoaded ? this.checkLoaded() : setTimeout(this.waitForFontsLoaded.bind(this), 20))
    }
    ,
    AnimationItem.prototype.checkLoaded = function() {
        if (!this.isLoaded && this.renderer.globalData.fontManager.isLoaded && (this.imagePreloader.loadedImages() || "canvas" !== this.renderer.rendererType) && this.imagePreloader.loadedFootages()) {
            this.isLoaded = !0;
            var t = getExpressionsPlugin();
            t && t.initExpressions(this),
            this.renderer.initItems(),
            setTimeout(function() {
                this.trigger("DOMLoaded")
            }
            .bind(this), 0),
            this.gotoFrame(),
            this.autoplay && this.play()
        }
    }
    ,
    AnimationItem.prototype.resize = function(t, e) {
        var r = "number" == typeof t ? t : void 0
          , i = "number" == typeof e ? e : void 0;
        this.renderer.updateContainerSize(r, i)
    }
    ,
    AnimationItem.prototype.setSubframe = function(t) {
        this.isSubframeEnabled = !!t
    }
    ,
    AnimationItem.prototype.gotoFrame = function() {
        this.currentFrame = this.isSubframeEnabled ? this.currentRawFrame : ~~this.currentRawFrame,
        this.timeCompleted !== this.totalFrames && this.currentFrame > this.timeCompleted && (this.currentFrame = this.timeCompleted),
        this.trigger("enterFrame"),
        this.renderFrame(),
        this.trigger("drawnFrame")
    }
    ,
    AnimationItem.prototype.renderFrame = function() {
        if (!1 !== this.isLoaded && this.renderer)
            try {
                this.renderer.renderFrame(this.currentFrame + this.firstFrame)
            } catch (t) {
                this.triggerRenderFrameError(t)
            }
    }
    ,
    AnimationItem.prototype.play = function(t) {
        t && this.name !== t || !0 === this.isPaused && (this.isPaused = !1,
        this.trigger("_pause"),
        this.audioController.resume(),
        this._idle && (this._idle = !1,
        this.trigger("_active")))
    }
    ,
    AnimationItem.prototype.pause = function(t) {
        t && this.name !== t || !1 === this.isPaused && (this.isPaused = !0,
        this.trigger("_play"),
        this._idle = !0,
        this.trigger("_idle"),
        this.audioController.pause())
    }
    ,
    AnimationItem.prototype.togglePause = function(t) {
        t && this.name !== t || (!0 === this.isPaused ? this.play() : this.pause())
    }
    ,
    AnimationItem.prototype.stop = function(t) {
        t && this.name !== t || (this.pause(),
        this.playCount = 0,
        this._completedLoop = !1,
        this.setCurrentRawFrameValue(0))
    }
    ,
    AnimationItem.prototype.getMarkerData = function(t) {
        for (var e, r = 0; r < this.markers.length; r += 1)
            if ((e = this.markers[r]).payload && e.payload.name === t)
                return e;
        return null
    }
    ,
    AnimationItem.prototype.goToAndStop = function(t, e, r) {
        if (!r || this.name === r) {
            var i = Number(t);
            if (isNaN(i)) {
                var n = this.getMarkerData(t);
                n && this.goToAndStop(n.time, !0)
            } else
                e ? this.setCurrentRawFrameValue(t) : this.setCurrentRawFrameValue(t * this.frameModifier);
            this.pause()
        }
    }
    ,
    AnimationItem.prototype.goToAndPlay = function(t, e, r) {
        if (!r || this.name === r) {
            var i = Number(t);
            if (isNaN(i)) {
                var n = this.getMarkerData(t);
                n && (n.duration ? this.playSegments([n.time, n.time + n.duration], !0) : this.goToAndStop(n.time, !0))
            } else
                this.goToAndStop(i, e, r);
            this.play()
        }
    }
    ,
    AnimationItem.prototype.advanceTime = function(t) {
        if (!0 !== this.isPaused && !1 !== this.isLoaded) {
            var e = this.currentRawFrame + t * this.frameModifier
              , r = !1;
            e >= this.totalFrames - 1 && this.frameModifier > 0 ? this.loop && this.playCount !== this.loop ? e >= this.totalFrames ? (this.playCount += 1,
            this.checkSegments(e % this.totalFrames) || (this.setCurrentRawFrameValue(e % this.totalFrames),
            this._completedLoop = !0,
            this.trigger("loopComplete"))) : this.setCurrentRawFrameValue(e) : this.checkSegments(e > this.totalFrames ? e % this.totalFrames : 0) || (r = !0,
            e = this.totalFrames - 1) : e < 0 ? this.checkSegments(e % this.totalFrames) || (!this.loop || this.playCount-- <= 0 && !0 !== this.loop ? (r = !0,
            e = 0) : (this.setCurrentRawFrameValue(this.totalFrames + e % this.totalFrames),
            this._completedLoop ? this.trigger("loopComplete") : this._completedLoop = !0)) : this.setCurrentRawFrameValue(e),
            r && (this.setCurrentRawFrameValue(e),
            this.pause(),
            this.trigger("complete"))
        }
    }
    ,
    AnimationItem.prototype.adjustSegment = function(t, e) {
        this.playCount = 0,
        t[1] < t[0] ? (this.frameModifier > 0 && (this.playSpeed < 0 ? this.setSpeed(-this.playSpeed) : this.setDirection(-1)),
        this.totalFrames = t[0] - t[1],
        this.timeCompleted = this.totalFrames,
        this.firstFrame = t[1],
        this.setCurrentRawFrameValue(this.totalFrames - .001 - e)) : t[1] > t[0] && (this.frameModifier < 0 && (this.playSpeed < 0 ? this.setSpeed(-this.playSpeed) : this.setDirection(1)),
        this.totalFrames = t[1] - t[0],
        this.timeCompleted = this.totalFrames,
        this.firstFrame = t[0],
        this.setCurrentRawFrameValue(.001 + e)),
        this.trigger("segmentStart")
    }
    ,
    AnimationItem.prototype.setSegment = function(t, e) {
        var r = -1;
        this.isPaused && (this.currentRawFrame + this.firstFrame < t ? r = t : this.currentRawFrame + this.firstFrame > e && (r = e - t)),
        this.firstFrame = t,
        this.totalFrames = e - t,
        this.timeCompleted = this.totalFrames,
        -1 !== r && this.goToAndStop(r, !0)
    }
    ,
    AnimationItem.prototype.playSegments = function(t, e) {
        if (e && (this.segments.length = 0),
        "object" === _typeof$4(t[0])) {
            var r, i = t.length;
            for (r = 0; r < i; r += 1)
                this.segments.push(t[r])
        } else
            this.segments.push(t);
        this.segments.length && e && this.adjustSegment(this.segments.shift(), 0),
        this.isPaused && this.play()
    }
    ,
    AnimationItem.prototype.resetSegments = function(t) {
        this.segments.length = 0,
        this.segments.push([this.animationData.ip, this.animationData.op]),
        t && this.checkSegments(0)
    }
    ,
    AnimationItem.prototype.checkSegments = function(t) {
        return !!this.segments.length && (this.adjustSegment(this.segments.shift(), t),
        !0)
    }
    ,
    AnimationItem.prototype.destroy = function(t) {
        t && this.name !== t || !this.renderer || (this.renderer.destroy(),
        this.imagePreloader.destroy(),
        this.trigger("destroy"),
        this._cbs = null,
        this.onEnterFrame = null,
        this.onLoopComplete = null,
        this.onComplete = null,
        this.onSegmentStart = null,
        this.onDestroy = null,
        this.renderer = null,
        this.renderer = null,
        this.imagePreloader = null,
        this.projectInterface = null)
    }
    ,
    AnimationItem.prototype.setCurrentRawFrameValue = function(t) {
        this.currentRawFrame = t,
        this.gotoFrame()
    }
    ,
    AnimationItem.prototype.setSpeed = function(t) {
        this.playSpeed = t,
        this.updaFrameModifier()
    }
    ,
    AnimationItem.prototype.setDirection = function(t) {
        this.playDirection = t < 0 ? -1 : 1,
        this.updaFrameModifier()
    }
    ,
    AnimationItem.prototype.setLoop = function(t) {
        this.loop = t
    }
    ,
    AnimationItem.prototype.setVolume = function(t, e) {
        e && this.name !== e || this.audioController.setVolume(t)
    }
    ,
    AnimationItem.prototype.getVolume = function() {
        return this.audioController.getVolume()
    }
    ,
    AnimationItem.prototype.mute = function(t) {
        t && this.name !== t || this.audioController.mute()
    }
    ,
    AnimationItem.prototype.unmute = function(t) {
        t && this.name !== t || this.audioController.unmute()
    }
    ,
    AnimationItem.prototype.updaFrameModifier = function() {
        this.frameModifier = this.frameMult * this.playSpeed * this.playDirection,
        this.audioController.setRate(this.playSpeed * this.playDirection)
    }
    ,
    AnimationItem.prototype.getPath = function() {
        return this.path
    }
    ,
    AnimationItem.prototype.getAssetsPath = function(t) {
        var e = "";
        if (t.e)
            e = t.p;
        else if (this.assetsPath) {
            var r = t.p;
            -1 !== r.indexOf("images/") && (r = r.split("/")[1]),
            e = this.assetsPath + r
        } else
            e = this.path,
            e += t.u ? t.u : "",
            e += t.p;
        return e
    }
    ,
    AnimationItem.prototype.getAssetData = function(t) {
        for (var e = 0, r = this.assets.length; e < r; ) {
            if (t === this.assets[e].id)
                return this.assets[e];
            e += 1
        }
        return null
    }
    ,
    AnimationItem.prototype.hide = function() {
        this.renderer.hide()
    }
    ,
    AnimationItem.prototype.show = function() {
        this.renderer.show()
    }
    ,
    AnimationItem.prototype.getDuration = function(t) {
        return t ? this.totalFrames : this.totalFrames / this.frameRate
    }
    ,
    AnimationItem.prototype.updateDocumentData = function(t, e, r) {
        try {
            this.renderer.getElementByPath(t).updateDocumentData(e, r)
        } catch (t) {}
    }
    ,
    AnimationItem.prototype.trigger = function(t) {
        if (this._cbs && this._cbs[t])
            switch (t) {
            case "enterFrame":
                this.triggerEvent(t, new BMEnterFrameEvent(t,this.currentFrame,this.totalFrames,this.frameModifier));
                break;
            case "drawnFrame":
                this.drawnFrameEvent.currentTime = this.currentFrame,
                this.drawnFrameEvent.totalTime = this.totalFrames,
                this.drawnFrameEvent.direction = this.frameModifier,
                this.triggerEvent(t, this.drawnFrameEvent);
                break;
            case "loopComplete":
                this.triggerEvent(t, new BMCompleteLoopEvent(t,this.loop,this.playCount,this.frameMult));
                break;
            case "complete":
                this.triggerEvent(t, new BMCompleteEvent(t,this.frameMult));
                break;
            case "segmentStart":
                this.triggerEvent(t, new BMSegmentStartEvent(t,this.firstFrame,this.totalFrames));
                break;
            case "destroy":
                this.triggerEvent(t, new BMDestroyEvent(t,this));
                break;
            default:
                this.triggerEvent(t)
            }
        "enterFrame" === t && this.onEnterFrame && this.onEnterFrame.call(this, new BMEnterFrameEvent(t,this.currentFrame,this.totalFrames,this.frameMult)),
        "loopComplete" === t && this.onLoopComplete && this.onLoopComplete.call(this, new BMCompleteLoopEvent(t,this.loop,this.playCount,this.frameMult)),
        "complete" === t && this.onComplete && this.onComplete.call(this, new BMCompleteEvent(t,this.frameMult)),
        "segmentStart" === t && this.onSegmentStart && this.onSegmentStart.call(this, new BMSegmentStartEvent(t,this.firstFrame,this.totalFrames)),
        "destroy" === t && this.onDestroy && this.onDestroy.call(this, new BMDestroyEvent(t,this))
    }
    ,
    AnimationItem.prototype.triggerRenderFrameError = function(t) {
        var e = new BMRenderFrameErrorEvent(t,this.currentFrame);
        this.triggerEvent("error", e),
        this.onError && this.onError.call(this, e)
    }
    ,
    AnimationItem.prototype.triggerConfigError = function(t) {
        var e = new BMConfigErrorEvent(t,this.currentFrame);
        this.triggerEvent("error", e),
        this.onError && this.onError.call(this, e)
    }
    ;
    var animationManager = function() {
        function t(t) {
            for (var e = 0, r = t.target; e < c; )
                h[e].animation === r && (h.splice(e, 1),
                e -= 1,
                c -= 1,
                r.isPaused || i()),
                e += 1
        }
        function e(t, e) {
            if (!t)
                return null;
            for (var r = 0; r < c; ) {
                if (h[r].elem === t && null !== h[r].elem)
                    return h[r].animation;
                r += 1
            }
            var i = new AnimationItem;
            return n(i, t),
            i.setData(t, e),
            i
        }
        function r() {
            f += 1,
            o()
        }
        function i() {
            f -= 1
        }
        function n(e, n) {
            e.addEventListener("destroy", t),
            e.addEventListener("_active", r),
            e.addEventListener("_idle", i),
            h.push({
                elem: n,
                animation: e
            }),
            c += 1
        }
        function s(t) {
            var e, r = t - p;
            for (e = 0; e < c; e += 1)
                h[e].animation.advanceTime(r);
            p = t,
            f && !d ? window.requestAnimationFrame(s) : u = !0
        }
        function a(t) {
            p = t,
            window.requestAnimationFrame(s)
        }
        function o() {
            !d && f && u && (window.requestAnimationFrame(a),
            u = !1)
        }
        var l = {}
          , h = []
          , p = 0
          , c = 0
          , f = 0
          , u = !0
          , d = !1;
        return l.registerAnimation = e,
        l.loadAnimation = function(t) {
            var e = new AnimationItem;
            return n(e, null),
            e.setParams(t),
            e
        }
        ,
        l.setSpeed = function(t, e) {
            var r;
            for (r = 0; r < c; r += 1)
                h[r].animation.setSpeed(t, e)
        }
        ,
        l.setDirection = function(t, e) {
            var r;
            for (r = 0; r < c; r += 1)
                h[r].animation.setDirection(t, e)
        }
        ,
        l.play = function(t) {
            var e;
            for (e = 0; e < c; e += 1)
                h[e].animation.play(t)
        }
        ,
        l.pause = function(t) {
            var e;
            for (e = 0; e < c; e += 1)
                h[e].animation.pause(t)
        }
        ,
        l.stop = function(t) {
            var e;
            for (e = 0; e < c; e += 1)
                h[e].animation.stop(t)
        }
        ,
        l.togglePause = function(t) {
            var e;
            for (e = 0; e < c; e += 1)
                h[e].animation.togglePause(t)
        }
        ,
        l.searchAnimations = function(t, r, i) {
            var n, s = [].concat([].slice.call(document.getElementsByClassName("lottie")), [].slice.call(document.getElementsByClassName("bodymovin"))), a = s.length;
            for (n = 0; n < a; n += 1)
                i && s[n].setAttribute("data-bm-type", i),
                e(s[n], t);
            if (r && 0 === a) {
                i || (i = "svg");
                var o = document.getElementsByTagName("body")[0];
                o.innerText = "";
                var l = createTag("div");
                l.style.width = "100%",
                l.style.height = "100%",
                l.setAttribute("data-bm-type", i),
                o.appendChild(l),
                e(l, t)
            }
        }
        ,
        l.resize = function() {
            var t;
            for (t = 0; t < c; t += 1)
                h[t].animation.resize()
        }
        ,
        l.goToAndStop = function(t, e, r) {
            var i;
            for (i = 0; i < c; i += 1)
                h[i].animation.goToAndStop(t, e, r)
        }
        ,
        l.destroy = function(t) {
            var e;
            for (e = c - 1; e >= 0; e -= 1)
                h[e].animation.destroy(t)
        }
        ,
        l.freeze = function() {
            d = !0
        }
        ,
        l.unfreeze = function() {
            d = !1,
            o()
        }
        ,
        l.setVolume = function(t, e) {
            var r;
            for (r = 0; r < c; r += 1)
                h[r].animation.setVolume(t, e)
        }
        ,
        l.mute = function(t) {
            var e;
            for (e = 0; e < c; e += 1)
                h[e].animation.mute(t)
        }
        ,
        l.unmute = function(t) {
            var e;
            for (e = 0; e < c; e += 1)
                h[e].animation.unmute(t)
        }
        ,
        l.getRegisteredAnimations = function() {
            var t, e = h.length, r = [];
            for (t = 0; t < e; t += 1)
                r.push(h[t].animation);
            return r
        }
        ,
        l
    }()
      , BezierFactory = function() {
        function t(t, e) {
            return 1 - 3 * e + 3 * t
        }
        function e(t, e) {
            return 3 * e - 6 * t
        }
        function r(t) {
            return 3 * t
        }
        function i(i, n, s) {
            return ((t(n, s) * i + e(n, s)) * i + r(n)) * i
        }
        function n(i, n, s) {
            return 3 * t(n, s) * i * i + 2 * e(n, s) * i + r(n)
        }
        function s(t) {
            this._p = t,
            this._mSampleValues = h ? new Float32Array(11) : new Array(11),
            this._precomputed = !1,
            this.get = this.get.bind(this)
        }
        var a = {
            getBezierEasing: function(t, e, r, i, n) {
                var a = n || ("bez_" + t + "_" + e + "_" + r + "_" + i).replace(/\./g, "p");
                if (o[a])
                    return o[a];
                var l = new s([t, e, r, i]);
                return o[a] = l,
                l
            }
        }
          , o = {}
          , l = .1
          , h = "function" == typeof Float32Array;
        return s.prototype = {
            get: function(t) {
                var e = this._p[0]
                  , r = this._p[1]
                  , n = this._p[2]
                  , s = this._p[3];
                return this._precomputed || this._precompute(),
                e === r && n === s ? t : 0 === t ? 0 : 1 === t ? 1 : i(this._getTForX(t), r, s)
            },
            _precompute: function() {
                var t = this._p[0]
                  , e = this._p[1]
                  , r = this._p[2]
                  , i = this._p[3];
                this._precomputed = !0,
                t === e && r === i || this._calcSampleValues()
            },
            _calcSampleValues: function() {
                for (var t = this._p[0], e = this._p[2], r = 0; r < 11; ++r)
                    this._mSampleValues[r] = i(r * l, t, e)
            },
            _getTForX: function(t) {
                for (var e = this._p[0], r = this._p[2], s = this._mSampleValues, a = 0, o = 1; 10 !== o && s[o] <= t; ++o)
                    a += l;
                var h = a + (t - s[--o]) / (s[o + 1] - s[o]) * l
                  , p = n(h, e, r);
                return p >= .001 ? function(t, e, r, s) {
                    for (var a = 0; a < 4; ++a) {
                        var o = n(e, r, s);
                        if (0 === o)
                            return e;
                        e -= (i(e, r, s) - t) / o
                    }
                    return e
                }(t, h, e, r) : 0 === p ? h : function(t, e, r, n, s) {
                    var a, o, l = 0;
                    do {
                        (a = i(o = e + (r - e) / 2, n, s) - t) > 0 ? r = o : e = o
                    } while (Math.abs(a) > 1e-7 && ++l < 10);
                    return o
                }(t, a, a + l, e, r)
            }
        },
        a
    }()
      , pooling = {
        double: function(t) {
            return t.concat(createSizedArray(t.length))
        }
    }
      , poolFactory = function(t, e, r) {
        var i = 0
          , n = t
          , s = createSizedArray(n);
        return {
            newElement: function() {
                return i ? s[i -= 1] : e()
            },
            release: function(t) {
                i === n && (s = pooling.double(s),
                n *= 2),
                r && r(t),
                s[i] = t,
                i += 1
            }
        }
    }
      , bezierLengthPool = poolFactory(8, (function() {
        return {
            addedLength: 0,
            percents: createTypedArray("float32", getDefaultCurveSegments()),
            lengths: createTypedArray("float32", getDefaultCurveSegments())
        }
    }
    ))
      , segmentsLengthPool = poolFactory(8, (function() {
        return {
            lengths: [],
            totalLength: 0
        }
    }
    ), (function(t) {
        var e, r = t.lengths.length;
        for (e = 0; e < r; e += 1)
            bezierLengthPool.release(t.lengths[e]);
        t.lengths.length = 0
    }
    ))
      , bez = bezFunction()
      , PropertyFactory = function() {
        function t(t, r) {
            var i, n = this.offsetTime;
            "multidimensional" === this.propType && (i = createTypedArray("float32", this.pv.length));
            for (var s, a, o, l, h, p, c, f, u, d = r.lastIndex, m = d, g = this.keyframes.length - 1, y = !0; y; ) {
                if (s = this.keyframes[m],
                a = this.keyframes[m + 1],
                m === g - 1 && t >= a.t - n) {
                    s.h && (s = a),
                    d = 0;
                    break
                }
                if (a.t - n > t) {
                    d = m;
                    break
                }
                m < g - 1 ? m += 1 : (d = 0,
                y = !1)
            }
            o = this.keyframesMetadata[m] || {};
            var v, b, x, S, P, E, C, T, w, A, k = a.t - n, _ = s.t - n;
            if (s.to) {
                o.bezierData || (o.bezierData = bez.buildBezierData(s.s, a.s || s.e, s.to, s.ti));
                var D = o.bezierData;
                if (t >= k || t < _) {
                    var M = t >= k ? D.points.length - 1 : 0;
                    for (h = D.points[M].point.length,
                    l = 0; l < h; l += 1)
                        i[l] = D.points[M].point[l]
                } else {
                    o.__fnct ? u = o.__fnct : (u = BezierFactory.getBezierEasing(s.o.x, s.o.y, s.i.x, s.i.y, s.n).get,
                    o.__fnct = u),
                    p = u((t - _) / (k - _));
                    var F, I = D.segmentLength * p, V = r.lastFrame < t && r._lastKeyframeIndex === m ? r._lastAddedLength : 0;
                    for (f = r.lastFrame < t && r._lastKeyframeIndex === m ? r._lastPoint : 0,
                    y = !0,
                    c = D.points.length; y; ) {
                        if (V += D.points[f].partialLength,
                        0 === I || 0 === p || f === D.points.length - 1) {
                            for (h = D.points[f].point.length,
                            l = 0; l < h; l += 1)
                                i[l] = D.points[f].point[l];
                            break
                        }
                        if (I >= V && I < V + D.points[f + 1].partialLength) {
                            for (F = (I - V) / D.points[f + 1].partialLength,
                            h = D.points[f].point.length,
                            l = 0; l < h; l += 1)
                                i[l] = D.points[f].point[l] + (D.points[f + 1].point[l] - D.points[f].point[l]) * F;
                            break
                        }
                        f < c - 1 ? f += 1 : y = !1
                    }
                    r._lastPoint = f,
                    r._lastAddedLength = V - D.points[f].partialLength,
                    r._lastKeyframeIndex = m
                }
            } else {
                var R, B, L, N, O;
                if (g = s.s.length,
                v = a.s || s.e,
                this.sh && 1 !== s.h)
                    if (t >= k)
                        i[0] = v[0],
                        i[1] = v[1],
                        i[2] = v[2];
                    else if (t <= _)
                        i[0] = s.s[0],
                        i[1] = s.s[1],
                        i[2] = s.s[2];
                    else {
                        var z, G;
                        b = i,
                        x = function(t, e, r) {
                            var i, n, s, a, o, l = [], h = t[0], p = t[1], c = t[2], f = t[3], u = e[0], d = e[1], m = e[2], g = e[3];
                            return (n = h * u + p * d + c * m + f * g) < 0 && (n = -n,
                            u = -u,
                            d = -d,
                            m = -m,
                            g = -g),
                            1 - n > 1e-6 ? (i = Math.acos(n),
                            s = Math.sin(i),
                            a = Math.sin((1 - r) * i) / s,
                            o = Math.sin(r * i) / s) : (a = 1 - r,
                            o = r),
                            l[0] = a * h + o * u,
                            l[1] = a * p + o * d,
                            l[2] = a * c + o * m,
                            l[3] = a * f + o * g,
                            l
                        }(e(s.s), e(v), (t - _) / (k - _)),
                        S = x[0],
                        P = x[1],
                        E = x[2],
                        C = x[3],
                        T = Math.atan2(2 * P * C - 2 * S * E, 1 - 2 * P * P - 2 * E * E),
                        w = Math.asin(2 * S * P + 2 * E * C),
                        A = Math.atan2(2 * S * C - 2 * P * E, 1 - 2 * S * S - 2 * E * E),
                        b[0] = T / degToRads,
                        b[1] = w / degToRads,
                        b[2] = A / degToRads
                    }
                else
                    for (m = 0; m < g; m += 1)
                        1 !== s.h && (t >= k ? p = 1 : t < _ ? p = 0 : (s.o.x.constructor === Array ? (o.__fnct || (o.__fnct = []),
                        o.__fnct[m] ? u = o.__fnct[m] : (R = void 0 === s.o.x[m] ? s.o.x[0] : s.o.x[m],
                        B = void 0 === s.o.y[m] ? s.o.y[0] : s.o.y[m],
                        L = void 0 === s.i.x[m] ? s.i.x[0] : s.i.x[m],
                        N = void 0 === s.i.y[m] ? s.i.y[0] : s.i.y[m],
                        u = BezierFactory.getBezierEasing(R, B, L, N).get,
                        o.__fnct[m] = u)) : o.__fnct ? u = o.__fnct : (R = s.o.x,
                        B = s.o.y,
                        L = s.i.x,
                        N = s.i.y,
                        u = BezierFactory.getBezierEasing(R, B, L, N).get,
                        s.keyframeMetadata = u),
                        p = u((t - _) / (k - _)))),
                        v = a.s || s.e,
                        O = 1 === s.h ? s.s[m] : s.s[m] + (v[m] - s.s[m]) * p,
                        "multidimensional" === this.propType ? i[m] = O : i = O
            }
            return r.lastIndex = d,
            i
        }
        function e(t) {
            var e = t[0] * degToRads
              , r = t[1] * degToRads
              , i = t[2] * degToRads
              , n = Math.cos(e / 2)
              , s = Math.cos(r / 2)
              , a = Math.cos(i / 2)
              , o = Math.sin(e / 2)
              , l = Math.sin(r / 2)
              , h = Math.sin(i / 2);
            return [o * l * a + n * s * h, o * s * a + n * l * h, n * l * a - o * s * h, n * s * a - o * l * h]
        }
        function r() {
            var t = this.comp.renderedFrame - this.offsetTime
              , e = this.keyframes[0].t - this.offsetTime
              , r = this.keyframes[this.keyframes.length - 1].t - this.offsetTime;
            if (!(t === this._caching.lastFrame || this._caching.lastFrame !== p && (this._caching.lastFrame >= r && t >= r || this._caching.lastFrame < e && t < e))) {
                this._caching.lastFrame >= t && (this._caching._lastKeyframeIndex = -1,
                this._caching.lastIndex = 0);
                var i = this.interpolateValue(t, this._caching);
                this.pv = i
            }
            return this._caching.lastFrame = t,
            this.pv
        }
        function i(t) {
            var e;
            if ("unidimensional" === this.propType)
                e = t * this.mult,
                c(this.v - e) > 1e-5 && (this.v = e,
                this._mdf = !0);
            else
                for (var r = 0, i = this.v.length; r < i; )
                    e = t[r] * this.mult,
                    c(this.v[r] - e) > 1e-5 && (this.v[r] = e,
                    this._mdf = !0),
                    r += 1
        }
        function n() {
            if (this.elem.globalData.frameId !== this.frameId && this.effectsSequence.length)
                if (this.lock)
                    this.setVValue(this.pv);
                else {
                    var t;
                    this.lock = !0,
                    this._mdf = this._isFirstFrame;
                    var e = this.effectsSequence.length
                      , r = this.kf ? this.pv : this.data.k;
                    for (t = 0; t < e; t += 1)
                        r = this.effectsSequence[t](r);
                    this.setVValue(r),
                    this._isFirstFrame = !1,
                    this.lock = !1,
                    this.frameId = this.elem.globalData.frameId
                }
        }
        function s(t) {
            this.effectsSequence.push(t),
            this.container.addDynamicProperty(this)
        }
        function a(t, e, r, a) {
            this.propType = "unidimensional",
            this.mult = r || 1,
            this.data = e,
            this.v = r ? e.k * r : e.k,
            this.pv = e.k,
            this._mdf = !1,
            this.elem = t,
            this.container = a,
            this.comp = t.comp,
            this.k = !1,
            this.kf = !1,
            this.vel = 0,
            this.effectsSequence = [],
            this._isFirstFrame = !0,
            this.getValue = n,
            this.setVValue = i,
            this.addEffect = s
        }
        function o(t, e, r, a) {
            var o;
            this.propType = "multidimensional",
            this.mult = r || 1,
            this.data = e,
            this._mdf = !1,
            this.elem = t,
            this.container = a,
            this.comp = t.comp,
            this.k = !1,
            this.kf = !1,
            this.frameId = -1;
            var l = e.k.length;
            for (this.v = createTypedArray("float32", l),
            this.pv = createTypedArray("float32", l),
            this.vel = createTypedArray("float32", l),
            o = 0; o < l; o += 1)
                this.v[o] = e.k[o] * this.mult,
                this.pv[o] = e.k[o];
            this._isFirstFrame = !0,
            this.effectsSequence = [],
            this.getValue = n,
            this.setVValue = i,
            this.addEffect = s
        }
        function l(e, a, o, l) {
            this.propType = "unidimensional",
            this.keyframes = a.k,
            this.keyframesMetadata = [],
            this.offsetTime = e.data.st,
            this.frameId = -1,
            this._caching = {
                lastFrame: p,
                lastIndex: 0,
                value: 0,
                _lastKeyframeIndex: -1
            },
            this.k = !0,
            this.kf = !0,
            this.data = a,
            this.mult = o || 1,
            this.elem = e,
            this.container = l,
            this.comp = e.comp,
            this.v = p,
            this.pv = p,
            this._isFirstFrame = !0,
            this.getValue = n,
            this.setVValue = i,
            this.interpolateValue = t,
            this.effectsSequence = [r.bind(this)],
            this.addEffect = s
        }
        function h(e, a, o, l) {
            var h;
            this.propType = "multidimensional";
            var c, f, u, d, m = a.k.length;
            for (h = 0; h < m - 1; h += 1)
                a.k[h].to && a.k[h].s && a.k[h + 1] && a.k[h + 1].s && (c = a.k[h].s,
                f = a.k[h + 1].s,
                u = a.k[h].to,
                d = a.k[h].ti,
                (2 === c.length && (c[0] !== f[0] || c[1] !== f[1]) && bez.pointOnLine2D(c[0], c[1], f[0], f[1], c[0] + u[0], c[1] + u[1]) && bez.pointOnLine2D(c[0], c[1], f[0], f[1], f[0] + d[0], f[1] + d[1]) || 3 === c.length && (c[0] !== f[0] || c[1] !== f[1] || c[2] !== f[2]) && bez.pointOnLine3D(c[0], c[1], c[2], f[0], f[1], f[2], c[0] + u[0], c[1] + u[1], c[2] + u[2]) && bez.pointOnLine3D(c[0], c[1], c[2], f[0], f[1], f[2], f[0] + d[0], f[1] + d[1], f[2] + d[2])) && (a.k[h].to = null,
                a.k[h].ti = null),
                c[0] === f[0] && c[1] === f[1] && 0 === u[0] && 0 === u[1] && 0 === d[0] && 0 === d[1] && (2 === c.length || c[2] === f[2] && 0 === u[2] && 0 === d[2]) && (a.k[h].to = null,
                a.k[h].ti = null));
            this.effectsSequence = [r.bind(this)],
            this.data = a,
            this.keyframes = a.k,
            this.keyframesMetadata = [],
            this.offsetTime = e.data.st,
            this.k = !0,
            this.kf = !0,
            this._isFirstFrame = !0,
            this.mult = o || 1,
            this.elem = e,
            this.container = l,
            this.comp = e.comp,
            this.getValue = n,
            this.setVValue = i,
            this.interpolateValue = t,
            this.frameId = -1;
            var g = a.k[0].s.length;
            for (this.v = createTypedArray("float32", g),
            this.pv = createTypedArray("float32", g),
            h = 0; h < g; h += 1)
                this.v[h] = p,
                this.pv[h] = p;
            this._caching = {
                lastFrame: p,
                lastIndex: 0,
                value: createTypedArray("float32", g)
            },
            this.addEffect = s
        }
        var p = initialDefaultFrame
          , c = Math.abs;
        return {
            getProp: function(t, e, r, i, n) {
                var s;
                if (e.k.length)
                    if ("number" == typeof e.k[0])
                        s = new o(t,e,i,n);
                    else
                        switch (r) {
                        case 0:
                            s = new l(t,e,i,n);
                            break;
                        case 1:
                            s = new h(t,e,i,n)
                        }
                else
                    s = new a(t,e,i,n);
                return s.effectsSequence.length && n.addDynamicProperty(s),
                s
            }
        }
    }();
    DynamicPropertyContainer.prototype = {
        addDynamicProperty: function(t) {
            -1 === this.dynamicProperties.indexOf(t) && (this.dynamicProperties.push(t),
            this.container.addDynamicProperty(this),
            this._isAnimated = !0)
        },
        iterateDynamicProperties: function() {
            var t;
            this._mdf = !1;
            var e = this.dynamicProperties.length;
            for (t = 0; t < e; t += 1)
                this.dynamicProperties[t].getValue(),
                this.dynamicProperties[t]._mdf && (this._mdf = !0)
        },
        initDynamicPropertyContainer: function(t) {
            this.container = t,
            this.dynamicProperties = [],
            this._mdf = !1,
            this._isAnimated = !1
        }
    };
    var pointPool = poolFactory(8, (function() {
        return createTypedArray("float32", 2)
    }
    ));
    ShapePath.prototype.setPathData = function(t, e) {
        this.c = t,
        this.setLength(e);
        for (var r = 0; r < e; )
            this.v[r] = pointPool.newElement(),
            this.o[r] = pointPool.newElement(),
            this.i[r] = pointPool.newElement(),
            r += 1
    }
    ,
    ShapePath.prototype.setLength = function(t) {
        for (; this._maxLength < t; )
            this.doubleArrayLength();
        this._length = t
    }
    ,
    ShapePath.prototype.doubleArrayLength = function() {
        this.v = this.v.concat(createSizedArray(this._maxLength)),
        this.i = this.i.concat(createSizedArray(this._maxLength)),
        this.o = this.o.concat(createSizedArray(this._maxLength)),
        this._maxLength *= 2
    }
    ,
    ShapePath.prototype.setXYAt = function(t, e, r, i, n) {
        var s;
        switch (this._length = Math.max(this._length, i + 1),
        this._length >= this._maxLength && this.doubleArrayLength(),
        r) {
        case "v":
            s = this.v;
            break;
        case "i":
            s = this.i;
            break;
        case "o":
            s = this.o;
            break;
        default:
            s = []
        }
        (!s[i] || s[i] && !n) && (s[i] = pointPool.newElement()),
        s[i][0] = t,
        s[i][1] = e
    }
    ,
    ShapePath.prototype.setTripleAt = function(t, e, r, i, n, s, a, o) {
        this.setXYAt(t, e, "v", a, o),
        this.setXYAt(r, i, "o", a, o),
        this.setXYAt(n, s, "i", a, o)
    }
    ,
    ShapePath.prototype.reverse = function() {
        var t = new ShapePath;
        t.setPathData(this.c, this._length);
        var e = this.v
          , r = this.o
          , i = this.i
          , n = 0;
        this.c && (t.setTripleAt(e[0][0], e[0][1], i[0][0], i[0][1], r[0][0], r[0][1], 0, !1),
        n = 1);
        var s, a = this._length - 1, o = this._length;
        for (s = n; s < o; s += 1)
            t.setTripleAt(e[a][0], e[a][1], i[a][0], i[a][1], r[a][0], r[a][1], s, !1),
            a -= 1;
        return t
    }
    ,
    ShapePath.prototype.length = function() {
        return this._length
    }
    ;
    var shapePool = (factory = poolFactory(4, (function() {
        return new ShapePath
    }
    ), (function(t) {
        var e, r = t._length;
        for (e = 0; e < r; e += 1)
            pointPool.release(t.v[e]),
            pointPool.release(t.i[e]),
            pointPool.release(t.o[e]),
            t.v[e] = null,
            t.i[e] = null,
            t.o[e] = null;
        t._length = 0,
        t.c = !1
    }
    )),
    factory.clone = function(t) {
        var e, r = factory.newElement(), i = void 0 === t._length ? t.v.length : t._length;
        for (r.setLength(i),
        r.c = t.c,
        e = 0; e < i; e += 1)
            r.setTripleAt(t.v[e][0], t.v[e][1], t.o[e][0], t.o[e][1], t.i[e][0], t.i[e][1], e);
        return r
    }
    ,
    factory), factory;
    ShapeCollection.prototype.addShape = function(t) {
        this._length === this._maxLength && (this.shapes = this.shapes.concat(createSizedArray(this._maxLength)),
        this._maxLength *= 2),
        this.shapes[this._length] = t,
        this._length += 1
    }
    ,
    ShapeCollection.prototype.releaseShapes = function() {
        var t;
        for (t = 0; t < this._length; t += 1)
            shapePool.release(this.shapes[t]);
        this._length = 0
    }
    ;
    var shapeCollectionPool = (ob = {
        newShapeCollection: function() {
            return _length ? pool[_length -= 1] : new ShapeCollection
        },
        release: function(t) {
            var e, r = t._length;
            for (e = 0; e < r; e += 1)
                shapePool.release(t.shapes[e]);
            t._length = 0,
            _length === _maxLength && (pool = pooling.double(pool),
            _maxLength *= 2),
            pool[_length] = t,
            _length += 1
        }
    },
    _length = 0,
    _maxLength = 4,
    pool = createSizedArray(_maxLength),
    ob), ob, _length, _maxLength, pool, ShapePropertyFactory = function() {
        function t(t, e, r) {
            var i, n, s, a, o, l, h, p, c, f = r.lastIndex, u = this.keyframes;
            if (t < u[0].t - this.offsetTime)
                i = u[0].s[0],
                s = !0,
                f = 0;
            else if (t >= u[u.length - 1].t - this.offsetTime)
                i = u[u.length - 1].s ? u[u.length - 1].s[0] : u[u.length - 2].e[0],
                s = !0;
            else {
                for (var d, m, g, y = f, v = u.length - 1, b = !0; b && (d = u[y],
                !((m = u[y + 1]).t - this.offsetTime > t)); )
                    y < v - 1 ? y += 1 : b = !1;
                if (g = this.keyframesMetadata[y] || {},
                f = y,
                !(s = 1 === d.h)) {
                    if (t >= m.t - this.offsetTime)
                        p = 1;
                    else if (t < d.t - this.offsetTime)
                        p = 0;
                    else {
                        var x;
                        g.__fnct ? x = g.__fnct : (x = BezierFactory.getBezierEasing(d.o.x, d.o.y, d.i.x, d.i.y).get,
                        g.__fnct = x),
                        p = x((t - (d.t - this.offsetTime)) / (m.t - this.offsetTime - (d.t - this.offsetTime)))
                    }
                    n = m.s ? m.s[0] : d.e[0]
                }
                i = d.s[0]
            }
            for (l = e._length,
            h = i.i[0].length,
            r.lastIndex = f,
            a = 0; a < l; a += 1)
                for (o = 0; o < h; o += 1)
                    c = s ? i.i[a][o] : i.i[a][o] + (n.i[a][o] - i.i[a][o]) * p,
                    e.i[a][o] = c,
                    c = s ? i.o[a][o] : i.o[a][o] + (n.o[a][o] - i.o[a][o]) * p,
                    e.o[a][o] = c,
                    c = s ? i.v[a][o] : i.v[a][o] + (n.v[a][o] - i.v[a][o]) * p,
                    e.v[a][o] = c
        }
        function e() {
            var t = this.comp.renderedFrame - this.offsetTime
              , e = this.keyframes[0].t - this.offsetTime
              , r = this.keyframes[this.keyframes.length - 1].t - this.offsetTime
              , i = this._caching.lastFrame;
            return i !== l && (i < e && t < e || i > r && t > r) || (this._caching.lastIndex = i < t ? this._caching.lastIndex : 0,
            this.interpolateShape(t, this.pv, this._caching)),
            this._caching.lastFrame = t,
            this.pv
        }
        function r() {
            this.paths = this.localShapeCollection
        }
        function i(t) {
            (function(t, e) {
                if (t._length !== e._length || t.c !== e.c)
                    return !1;
                var r, i = t._length;
                for (r = 0; r < i; r += 1)
                    if (t.v[r][0] !== e.v[r][0] || t.v[r][1] !== e.v[r][1] || t.o[r][0] !== e.o[r][0] || t.o[r][1] !== e.o[r][1] || t.i[r][0] !== e.i[r][0] || t.i[r][1] !== e.i[r][1])
                        return !1;
                return !0
            }
            )(this.v, t) || (this.v = shapePool.clone(t),
            this.localShapeCollection.releaseShapes(),
            this.localShapeCollection.addShape(this.v),
            this._mdf = !0,
            this.paths = this.localShapeCollection)
        }
        function n() {
            if (this.elem.globalData.frameId !== this.frameId)
                if (this.effectsSequence.length)
                    if (this.lock)
                        this.setVValue(this.pv);
                    else {
                        var t, e;
                        this.lock = !0,
                        this._mdf = !1,
                        t = this.kf ? this.pv : this.data.ks ? this.data.ks.k : this.data.pt.k;
                        var r = this.effectsSequence.length;
                        for (e = 0; e < r; e += 1)
                            t = this.effectsSequence[e](t);
                        this.setVValue(t),
                        this.lock = !1,
                        this.frameId = this.elem.globalData.frameId
                    }
                else
                    this._mdf = !1
        }
        function s(t, e, i) {
            this.propType = "shape",
            this.comp = t.comp,
            this.container = t,
            this.elem = t,
            this.data = e,
            this.k = !1,
            this.kf = !1,
            this._mdf = !1;
            var n = 3 === i ? e.pt.k : e.ks.k;
            this.v = shapePool.clone(n),
            this.pv = shapePool.clone(this.v),
            this.localShapeCollection = shapeCollectionPool.newShapeCollection(),
            this.paths = this.localShapeCollection,
            this.paths.addShape(this.v),
            this.reset = r,
            this.effectsSequence = []
        }
        function a(t) {
            this.effectsSequence.push(t),
            this.container.addDynamicProperty(this)
        }
        function o(t, i, n) {
            this.propType = "shape",
            this.comp = t.comp,
            this.elem = t,
            this.container = t,
            this.offsetTime = t.data.st,
            this.keyframes = 3 === n ? i.pt.k : i.ks.k,
            this.keyframesMetadata = [],
            this.k = !0,
            this.kf = !0;
            var s = this.keyframes[0].s[0].i.length;
            this.v = shapePool.newElement(),
            this.v.setPathData(this.keyframes[0].s[0].c, s),
            this.pv = shapePool.clone(this.v),
            this.localShapeCollection = shapeCollectionPool.newShapeCollection(),
            this.paths = this.localShapeCollection,
            this.paths.addShape(this.v),
            this.lastFrame = l,
            this.reset = r,
            this._caching = {
                lastFrame: l,
                lastIndex: 0
            },
            this.effectsSequence = [e.bind(this)]
        }
        var l = -999999;
        s.prototype.interpolateShape = t,
        s.prototype.getValue = n,
        s.prototype.setVValue = i,
        s.prototype.addEffect = a,
        o.prototype.getValue = n,
        o.prototype.interpolateShape = t,
        o.prototype.setVValue = i,
        o.prototype.addEffect = a;
        var h = function() {
            function t(t, e) {
                this.v = shapePool.newElement(),
                this.v.setPathData(!0, 4),
                this.localShapeCollection = shapeCollectionPool.newShapeCollection(),
                this.paths = this.localShapeCollection,
                this.localShapeCollection.addShape(this.v),
                this.d = e.d,
                this.elem = t,
                this.comp = t.comp,
                this.frameId = -1,
                this.initDynamicPropertyContainer(t),
                this.p = PropertyFactory.getProp(t, e.p, 1, 0, this),
                this.s = PropertyFactory.getProp(t, e.s, 1, 0, this),
                this.dynamicProperties.length ? this.k = !0 : (this.k = !1,
                this.convertEllToPath())
            }
            var e = roundCorner;
            return t.prototype = {
                reset: r,
                getValue: function() {
                    this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId,
                    this.iterateDynamicProperties(),
                    this._mdf && this.convertEllToPath())
                },
                convertEllToPath: function() {
                    var t = this.p.v[0]
                      , r = this.p.v[1]
                      , i = this.s.v[0] / 2
                      , n = this.s.v[1] / 2
                      , s = 3 !== this.d
                      , a = this.v;
                    a.v[0][0] = t,
                    a.v[0][1] = r - n,
                    a.v[1][0] = s ? t + i : t - i,
                    a.v[1][1] = r,
                    a.v[2][0] = t,
                    a.v[2][1] = r + n,
                    a.v[3][0] = s ? t - i : t + i,
                    a.v[3][1] = r,
                    a.i[0][0] = s ? t - i * e : t + i * e,
                    a.i[0][1] = r - n,
                    a.i[1][0] = s ? t + i : t - i,
                    a.i[1][1] = r - n * e,
                    a.i[2][0] = s ? t + i * e : t - i * e,
                    a.i[2][1] = r + n,
                    a.i[3][0] = s ? t - i : t + i,
                    a.i[3][1] = r + n * e,
                    a.o[0][0] = s ? t + i * e : t - i * e,
                    a.o[0][1] = r - n,
                    a.o[1][0] = s ? t + i : t - i,
                    a.o[1][1] = r + n * e,
                    a.o[2][0] = s ? t - i * e : t + i * e,
                    a.o[2][1] = r + n,
                    a.o[3][0] = s ? t - i : t + i,
                    a.o[3][1] = r - n * e
                }
            },
            extendPrototype([DynamicPropertyContainer], t),
            t
        }()
          , p = function() {
            function t(t, e) {
                this.v = shapePool.newElement(),
                this.v.setPathData(!0, 0),
                this.elem = t,
                this.comp = t.comp,
                this.data = e,
                this.frameId = -1,
                this.d = e.d,
                this.initDynamicPropertyContainer(t),
                1 === e.sy ? (this.ir = PropertyFactory.getProp(t, e.ir, 0, 0, this),
                this.is = PropertyFactory.getProp(t, e.is, 0, .01, this),
                this.convertToPath = this.convertStarToPath) : this.convertToPath = this.convertPolygonToPath,
                this.pt = PropertyFactory.getProp(t, e.pt, 0, 0, this),
                this.p = PropertyFactory.getProp(t, e.p, 1, 0, this),
                this.r = PropertyFactory.getProp(t, e.r, 0, degToRads, this),
                this.or = PropertyFactory.getProp(t, e.or, 0, 0, this),
                this.os = PropertyFactory.getProp(t, e.os, 0, .01, this),
                this.localShapeCollection = shapeCollectionPool.newShapeCollection(),
                this.localShapeCollection.addShape(this.v),
                this.paths = this.localShapeCollection,
                this.dynamicProperties.length ? this.k = !0 : (this.k = !1,
                this.convertToPath())
            }
            return t.prototype = {
                reset: r,
                getValue: function() {
                    this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId,
                    this.iterateDynamicProperties(),
                    this._mdf && this.convertToPath())
                },
                convertStarToPath: function() {
                    var t, e, r, i, n = 2 * Math.floor(this.pt.v), s = 2 * Math.PI / n, a = !0, o = this.or.v, l = this.ir.v, h = this.os.v, p = this.is.v, c = 2 * Math.PI * o / (2 * n), f = 2 * Math.PI * l / (2 * n), u = -Math.PI / 2;
                    u += this.r.v;
                    var d = 3 === this.data.d ? -1 : 1;
                    for (this.v._length = 0,
                    t = 0; t < n; t += 1) {
                        r = a ? h : p,
                        i = a ? c : f;
                        var m = (e = a ? o : l) * Math.cos(u)
                          , g = e * Math.sin(u)
                          , y = 0 === m && 0 === g ? 0 : g / Math.sqrt(m * m + g * g)
                          , v = 0 === m && 0 === g ? 0 : -m / Math.sqrt(m * m + g * g);
                        m += +this.p.v[0],
                        g += +this.p.v[1],
                        this.v.setTripleAt(m, g, m - y * i * r * d, g - v * i * r * d, m + y * i * r * d, g + v * i * r * d, t, !0),
                        a = !a,
                        u += s * d
                    }
                },
                convertPolygonToPath: function() {
                    var t, e = Math.floor(this.pt.v), r = 2 * Math.PI / e, i = this.or.v, n = this.os.v, s = 2 * Math.PI * i / (4 * e), a = .5 * -Math.PI, o = 3 === this.data.d ? -1 : 1;
                    for (a += this.r.v,
                    this.v._length = 0,
                    t = 0; t < e; t += 1) {
                        var l = i * Math.cos(a)
                          , h = i * Math.sin(a)
                          , p = 0 === l && 0 === h ? 0 : h / Math.sqrt(l * l + h * h)
                          , c = 0 === l && 0 === h ? 0 : -l / Math.sqrt(l * l + h * h);
                        l += +this.p.v[0],
                        h += +this.p.v[1],
                        this.v.setTripleAt(l, h, l - p * s * n * o, h - c * s * n * o, l + p * s * n * o, h + c * s * n * o, t, !0),
                        a += r * o
                    }
                    this.paths.length = 0,
                    this.paths[0] = this.v
                }
            },
            extendPrototype([DynamicPropertyContainer], t),
            t
        }()
          , c = function() {
            function t(t, e) {
                this.v = shapePool.newElement(),
                this.v.c = !0,
                this.localShapeCollection = shapeCollectionPool.newShapeCollection(),
                this.localShapeCollection.addShape(this.v),
                this.paths = this.localShapeCollection,
                this.elem = t,
                this.comp = t.comp,
                this.frameId = -1,
                this.d = e.d,
                this.initDynamicPropertyContainer(t),
                this.p = PropertyFactory.getProp(t, e.p, 1, 0, this),
                this.s = PropertyFactory.getProp(t, e.s, 1, 0, this),
                this.r = PropertyFactory.getProp(t, e.r, 0, 0, this),
                this.dynamicProperties.length ? this.k = !0 : (this.k = !1,
                this.convertRectToPath())
            }
            return t.prototype = {
                convertRectToPath: function() {
                    var t = this.p.v[0]
                      , e = this.p.v[1]
                      , r = this.s.v[0] / 2
                      , i = this.s.v[1] / 2
                      , n = bmMin(r, i, this.r.v)
                      , s = n * (1 - roundCorner);
                    this.v._length = 0,
                    2 === this.d || 1 === this.d ? (this.v.setTripleAt(t + r, e - i + n, t + r, e - i + n, t + r, e - i + s, 0, !0),
                    this.v.setTripleAt(t + r, e + i - n, t + r, e + i - s, t + r, e + i - n, 1, !0),
                    0 !== n ? (this.v.setTripleAt(t + r - n, e + i, t + r - n, e + i, t + r - s, e + i, 2, !0),
                    this.v.setTripleAt(t - r + n, e + i, t - r + s, e + i, t - r + n, e + i, 3, !0),
                    this.v.setTripleAt(t - r, e + i - n, t - r, e + i - n, t - r, e + i - s, 4, !0),
                    this.v.setTripleAt(t - r, e - i + n, t - r, e - i + s, t - r, e - i + n, 5, !0),
                    this.v.setTripleAt(t - r + n, e - i, t - r + n, e - i, t - r + s, e - i, 6, !0),
                    this.v.setTripleAt(t + r - n, e - i, t + r - s, e - i, t + r - n, e - i, 7, !0)) : (this.v.setTripleAt(t - r, e + i, t - r + s, e + i, t - r, e + i, 2),
                    this.v.setTripleAt(t - r, e - i, t - r, e - i + s, t - r, e - i, 3))) : (this.v.setTripleAt(t + r, e - i + n, t + r, e - i + s, t + r, e - i + n, 0, !0),
                    0 !== n ? (this.v.setTripleAt(t + r - n, e - i, t + r - n, e - i, t + r - s, e - i, 1, !0),
                    this.v.setTripleAt(t - r + n, e - i, t - r + s, e - i, t - r + n, e - i, 2, !0),
                    this.v.setTripleAt(t - r, e - i + n, t - r, e - i + n, t - r, e - i + s, 3, !0),
                    this.v.setTripleAt(t - r, e + i - n, t - r, e + i - s, t - r, e + i - n, 4, !0),
                    this.v.setTripleAt(t - r + n, e + i, t - r + n, e + i, t - r + s, e + i, 5, !0),
                    this.v.setTripleAt(t + r - n, e + i, t + r - s, e + i, t + r - n, e + i, 6, !0),
                    this.v.setTripleAt(t + r, e + i - n, t + r, e + i - n, t + r, e + i - s, 7, !0)) : (this.v.setTripleAt(t - r, e - i, t - r + s, e - i, t - r, e - i, 1, !0),
                    this.v.setTripleAt(t - r, e + i, t - r, e + i - s, t - r, e + i, 2, !0),
                    this.v.setTripleAt(t + r, e + i, t + r - s, e + i, t + r, e + i, 3, !0)))
                },
                getValue: function() {
                    this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId,
                    this.iterateDynamicProperties(),
                    this._mdf && this.convertRectToPath())
                },
                reset: r
            },
            extendPrototype([DynamicPropertyContainer], t),
            t
        }()
          , f = {
            getShapeProp: function(t, e, r) {
                var i;
                return 3 === r || 4 === r ? i = (3 === r ? e.pt : e.ks).k.length ? new o(t,e,r) : new s(t,e,r) : 5 === r ? i = new c(t,e) : 6 === r ? i = new h(t,e) : 7 === r && (i = new p(t,e)),
                i.k && t.addDynamicProperty(i),
                i
            },
            getConstructorFunction: function() {
                return s
            },
            getKeyframedConstructorFunction: function() {
                return o
            }
        };
        return f
    }(), Matrix = function() {
        function t() {
            return this.props[0] = 1,
            this.props[1] = 0,
            this.props[2] = 0,
            this.props[3] = 0,
            this.props[4] = 0,
            this.props[5] = 1,
            this.props[6] = 0,
            this.props[7] = 0,
            this.props[8] = 0,
            this.props[9] = 0,
            this.props[10] = 1,
            this.props[11] = 0,
            this.props[12] = 0,
            this.props[13] = 0,
            this.props[14] = 0,
            this.props[15] = 1,
            this
        }
        function e(t) {
            if (0 === t)
                return this;
            var e = _(t)
              , r = D(t);
            return this._t(e, -r, 0, 0, r, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
        }
        function r(t) {
            if (0 === t)
                return this;
            var e = _(t)
              , r = D(t);
            return this._t(1, 0, 0, 0, 0, e, -r, 0, 0, r, e, 0, 0, 0, 0, 1)
        }
        function i(t) {
            if (0 === t)
                return this;
            var e = _(t)
              , r = D(t);
            return this._t(e, 0, r, 0, 0, 1, 0, 0, -r, 0, e, 0, 0, 0, 0, 1)
        }
        function n(t) {
            if (0 === t)
                return this;
            var e = _(t)
              , r = D(t);
            return this._t(e, -r, 0, 0, r, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
        }
        function s(t, e) {
            return this._t(1, e, t, 1, 0, 0)
        }
        function a(t, e) {
            return this.shear(M(t), M(e))
        }
        function o(t, e) {
            var r = _(e)
              , i = D(e);
            return this._t(r, i, 0, 0, -i, r, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)._t(1, 0, 0, 0, M(t), 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)._t(r, -i, 0, 0, i, r, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
        }
        function l(t, e, r) {
            return r || 0 === r || (r = 1),
            1 === t && 1 === e && 1 === r ? this : this._t(t, 0, 0, 0, 0, e, 0, 0, 0, 0, r, 0, 0, 0, 0, 1)
        }
        function h(t, e, r, i, n, s, a, o, l, h, p, c, f, u, d, m) {
            return this.props[0] = t,
            this.props[1] = e,
            this.props[2] = r,
            this.props[3] = i,
            this.props[4] = n,
            this.props[5] = s,
            this.props[6] = a,
            this.props[7] = o,
            this.props[8] = l,
            this.props[9] = h,
            this.props[10] = p,
            this.props[11] = c,
            this.props[12] = f,
            this.props[13] = u,
            this.props[14] = d,
            this.props[15] = m,
            this
        }
        function p(t, e, r) {
            return r = r || 0,
            0 !== t || 0 !== e || 0 !== r ? this._t(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, t, e, r, 1) : this
        }
        function c(t, e, r, i, n, s, a, o, l, h, p, c, f, u, d, m) {
            var g = this.props;
            if (1 === t && 0 === e && 0 === r && 0 === i && 0 === n && 1 === s && 0 === a && 0 === o && 0 === l && 0 === h && 1 === p && 0 === c)
                return g[12] = g[12] * t + g[15] * f,
                g[13] = g[13] * s + g[15] * u,
                g[14] = g[14] * p + g[15] * d,
                g[15] *= m,
                this._identityCalculated = !1,
                this;
            var y = g[0]
              , v = g[1]
              , b = g[2]
              , x = g[3]
              , S = g[4]
              , P = g[5]
              , E = g[6]
              , C = g[7]
              , T = g[8]
              , w = g[9]
              , A = g[10]
              , k = g[11]
              , _ = g[12]
              , D = g[13]
              , M = g[14]
              , F = g[15];
            return g[0] = y * t + v * n + b * l + x * f,
            g[1] = y * e + v * s + b * h + x * u,
            g[2] = y * r + v * a + b * p + x * d,
            g[3] = y * i + v * o + b * c + x * m,
            g[4] = S * t + P * n + E * l + C * f,
            g[5] = S * e + P * s + E * h + C * u,
            g[6] = S * r + P * a + E * p + C * d,
            g[7] = S * i + P * o + E * c + C * m,
            g[8] = T * t + w * n + A * l + k * f,
            g[9] = T * e + w * s + A * h + k * u,
            g[10] = T * r + w * a + A * p + k * d,
            g[11] = T * i + w * o + A * c + k * m,
            g[12] = _ * t + D * n + M * l + F * f,
            g[13] = _ * e + D * s + M * h + F * u,
            g[14] = _ * r + D * a + M * p + F * d,
            g[15] = _ * i + D * o + M * c + F * m,
            this._identityCalculated = !1,
            this
        }
        function f() {
            return this._identityCalculated || (this._identity = !(1 !== this.props[0] || 0 !== this.props[1] || 0 !== this.props[2] || 0 !== this.props[3] || 0 !== this.props[4] || 1 !== this.props[5] || 0 !== this.props[6] || 0 !== this.props[7] || 0 !== this.props[8] || 0 !== this.props[9] || 1 !== this.props[10] || 0 !== this.props[11] || 0 !== this.props[12] || 0 !== this.props[13] || 0 !== this.props[14] || 1 !== this.props[15]),
            this._identityCalculated = !0),
            this._identity
        }
        function u(t) {
            for (var e = 0; e < 16; ) {
                if (t.props[e] !== this.props[e])
                    return !1;
                e += 1
            }
            return !0
        }
        function d(t) {
            var e;
            for (e = 0; e < 16; e += 1)
                t.props[e] = this.props[e];
            return t
        }
        function m(t) {
            var e;
            for (e = 0; e < 16; e += 1)
                this.props[e] = t[e]
        }
        function g(t, e, r) {
            return {
                x: t * this.props[0] + e * this.props[4] + r * this.props[8] + this.props[12],
                y: t * this.props[1] + e * this.props[5] + r * this.props[9] + this.props[13],
                z: t * this.props[2] + e * this.props[6] + r * this.props[10] + this.props[14]
            }
        }
        function y(t, e, r) {
            return t * this.props[0] + e * this.props[4] + r * this.props[8] + this.props[12]
        }
        function v(t, e, r) {
            return t * this.props[1] + e * this.props[5] + r * this.props[9] + this.props[13]
        }
        function b(t, e, r) {
            return t * this.props[2] + e * this.props[6] + r * this.props[10] + this.props[14]
        }
        function x() {
            var t = this.props[0] * this.props[5] - this.props[1] * this.props[4]
              , e = this.props[5] / t
              , r = -this.props[1] / t
              , i = -this.props[4] / t
              , n = this.props[0] / t
              , s = (this.props[4] * this.props[13] - this.props[5] * this.props[12]) / t
              , a = -(this.props[0] * this.props[13] - this.props[1] * this.props[12]) / t
              , o = new Matrix;
            return o.props[0] = e,
            o.props[1] = r,
            o.props[4] = i,
            o.props[5] = n,
            o.props[12] = s,
            o.props[13] = a,
            o
        }
        function S(t) {
            return this.getInverseMatrix().applyToPointArray(t[0], t[1], t[2] || 0)
        }
        function P(t) {
            var e, r = t.length, i = [];
            for (e = 0; e < r; e += 1)
                i[e] = S(t[e]);
            return i
        }
        function E(t, e, r) {
            var i = createTypedArray("float32", 6);
            if (this.isIdentity())
                i[0] = t[0],
                i[1] = t[1],
                i[2] = e[0],
                i[3] = e[1],
                i[4] = r[0],
                i[5] = r[1];
            else {
                var n = this.props[0]
                  , s = this.props[1]
                  , a = this.props[4]
                  , o = this.props[5]
                  , l = this.props[12]
                  , h = this.props[13];
                i[0] = t[0] * n + t[1] * a + l,
                i[1] = t[0] * s + t[1] * o + h,
                i[2] = e[0] * n + e[1] * a + l,
                i[3] = e[0] * s + e[1] * o + h,
                i[4] = r[0] * n + r[1] * a + l,
                i[5] = r[0] * s + r[1] * o + h
            }
            return i
        }
        function C(t, e, r) {
            return this.isIdentity() ? [t, e, r] : [t * this.props[0] + e * this.props[4] + r * this.props[8] + this.props[12], t * this.props[1] + e * this.props[5] + r * this.props[9] + this.props[13], t * this.props[2] + e * this.props[6] + r * this.props[10] + this.props[14]]
        }
        function T(t, e) {
            if (this.isIdentity())
                return t + "," + e;
            var r = this.props;
            return Math.round(100 * (t * r[0] + e * r[4] + r[12])) / 100 + "," + Math.round(100 * (t * r[1] + e * r[5] + r[13])) / 100
        }
        function w() {
            for (var t = 0, e = this.props, r = "matrix3d("; t < 16; )
                r += F(1e4 * e[t]) / 1e4,
                r += 15 === t ? ")" : ",",
                t += 1;
            return r
        }
        function A(t) {
            return t < 1e-6 && t > 0 || t > -1e-6 && t < 0 ? F(1e4 * t) / 1e4 : t
        }
        function k() {
            var t = this.props;
            return "matrix(" + A(t[0]) + "," + A(t[1]) + "," + A(t[4]) + "," + A(t[5]) + "," + A(t[12]) + "," + A(t[13]) + ")"
        }
        var _ = Math.cos
          , D = Math.sin
          , M = Math.tan
          , F = Math.round;
        return function() {
            this.reset = t,
            this.rotate = e,
            this.rotateX = r,
            this.rotateY = i,
            this.rotateZ = n,
            this.skew = a,
            this.skewFromAxis = o,
            this.shear = s,
            this.scale = l,
            this.setTransform = h,
            this.translate = p,
            this.transform = c,
            this.applyToPoint = g,
            this.applyToX = y,
            this.applyToY = v,
            this.applyToZ = b,
            this.applyToPointArray = C,
            this.applyToTriplePoints = E,
            this.applyToPointStringified = T,
            this.toCSS = w,
            this.to2dCSS = k,
            this.clone = d,
            this.cloneFromProps = m,
            this.equals = u,
            this.inversePoints = P,
            this.inversePoint = S,
            this.getInverseMatrix = x,
            this._t = this.transform,
            this.isIdentity = f,
            this._identity = !0,
            this._identityCalculated = !1,
            this.props = createTypedArray("float32", 16),
            this.reset()
        }
    }(), lottie = {}, standalone = "__[STANDALONE]__", animationData = "__[ANIMATIONDATA]__", renderer = "";
    lottie.play = animationManager.play,
    lottie.pause = animationManager.pause,
    lottie.setLocationHref = setLocation,
    lottie.togglePause = animationManager.togglePause,
    lottie.setSpeed = animationManager.setSpeed,
    lottie.setDirection = animationManager.setDirection,
    lottie.stop = animationManager.stop,
    lottie.searchAnimations = searchAnimations,
    lottie.registerAnimation = animationManager.registerAnimation,
    lottie.loadAnimation = loadAnimation,
    lottie.setSubframeRendering = setSubframeRendering,
    lottie.resize = animationManager.resize,
    lottie.goToAndStop = animationManager.goToAndStop,
    lottie.destroy = animationManager.destroy,
    lottie.setQuality = setQuality,
    lottie.inBrowser = inBrowser,
    lottie.installPlugin = installPlugin,
    lottie.freeze = animationManager.freeze,
    lottie.unfreeze = animationManager.unfreeze,
    lottie.setVolume = animationManager.setVolume,
    lottie.mute = animationManager.mute,
    lottie.unmute = animationManager.unmute,
    lottie.getRegisteredAnimations = animationManager.getRegisteredAnimations,
    lottie.useWebWorker = setWebWorker,
    lottie.setIDPrefix = setPrefix,
    lottie.__getFactory = getFactory,
    lottie.version = "5.10.2";
    var queryString = "";
    if (standalone) {
        var scripts = document.getElementsByTagName("script")
          , index = scripts.length - 1
          , myScript = scripts[index] || {
            src: ""
        };
        queryString = myScript.src ? myScript.src.replace(/^[^\?]+\??/, "") : "",
        renderer = getQueryVariable("renderer")
    }
    var readyStateCheckInterval = setInterval(checkReady, 100);
    try {
        "object" === ("undefined" == typeof exports ? "undefined" : _typeof$3(exports)) && "undefined" != typeof module || "function" == typeof define && define.amd || (window.bodymovin = lottie)
    } catch (t) {}
    var ShapeModifiers = (t = {},
    e = {},
    t.registerModifier = function(t, r) {
        e[t] || (e[t] = r)
    }
    ,
    t.getModifier = function(t, r, i) {
        return new e[t](r,i)
    }
    ,
    t), t, e;
    ShapeModifier.prototype.initModifierProperties = function() {}
    ,
    ShapeModifier.prototype.addShapeToModifier = function() {}
    ,
    ShapeModifier.prototype.addShape = function(t) {
        if (!this.closed) {
            t.sh.container.addDynamicProperty(t.sh);
            var e = {
                shape: t.sh,
                data: t,
                localShapeCollection: shapeCollectionPool.newShapeCollection()
            };
            this.shapes.push(e),
            this.addShapeToModifier(e),
            this._isAnimated && t.setAsAnimated()
        }
    }
    ,
    ShapeModifier.prototype.init = function(t, e) {
        this.shapes = [],
        this.elem = t,
        this.initDynamicPropertyContainer(t),
        this.initModifierProperties(t, e),
        this.frameId = initialDefaultFrame,
        this.closed = !1,
        this.k = !1,
        this.dynamicProperties.length ? this.k = !0 : this.getValue(!0)
    }
    ,
    ShapeModifier.prototype.processKeys = function() {
        this.elem.globalData.frameId !== this.frameId && (this.frameId = this.elem.globalData.frameId,
        this.iterateDynamicProperties())
    }
    ,
    extendPrototype([DynamicPropertyContainer], ShapeModifier),
    extendPrototype([ShapeModifier], TrimModifier),
    TrimModifier.prototype.initModifierProperties = function(t, e) {
        this.s = PropertyFactory.getProp(t, e.s, 0, .01, this),
        this.e = PropertyFactory.getProp(t, e.e, 0, .01, this),
        this.o = PropertyFactory.getProp(t, e.o, 0, 0, this),
        this.sValue = 0,
        this.eValue = 0,
        this.getValue = this.processKeys,
        this.m = e.m,
        this._isAnimated = !!this.s.effectsSequence.length || !!this.e.effectsSequence.length || !!this.o.effectsSequence.length
    }
    ,
    TrimModifier.prototype.addShapeToModifier = function(t) {
        t.pathsData = []
    }
    ,
    TrimModifier.prototype.calculateShapeEdges = function(t, e, r, i, n) {
        var s = [];
        e <= 1 ? s.push({
            s: t,
            e: e
        }) : t >= 1 ? s.push({
            s: t - 1,
            e: e - 1
        }) : (s.push({
            s: t,
            e: 1
        }),
        s.push({
            s: 0,
            e: e - 1
        }));
        var a, o, l = [], h = s.length;
        for (a = 0; a < h; a += 1) {
            var p, c;
            (o = s[a]).e * n < i || o.s * n > i + r || (p = o.s * n <= i ? 0 : (o.s * n - i) / r,
            c = o.e * n >= i + r ? 1 : (o.e * n - i) / r,
            l.push([p, c]))
        }
        return l.length || l.push([0, 0]),
        l
    }
    ,
    TrimModifier.prototype.releasePathsData = function(t) {
        var e, r = t.length;
        for (e = 0; e < r; e += 1)
            segmentsLengthPool.release(t[e]);
        return t.length = 0,
        t
    }
    ,
    TrimModifier.prototype.processShapes = function(t) {
        var e, r, i, n;
        if (this._mdf || t) {
            var s = this.o.v % 360 / 360;
            if (s < 0 && (s += 1),
            (e = this.s.v > 1 ? 1 + s : this.s.v < 0 ? 0 + s : this.s.v + s) > (r = this.e.v > 1 ? 1 + s : this.e.v < 0 ? 0 + s : this.e.v + s)) {
                var a = e;
                e = r,
                r = a
            }
            e = 1e-4 * Math.round(1e4 * e),
            r = 1e-4 * Math.round(1e4 * r),
            this.sValue = e,
            this.eValue = r
        } else
            e = this.sValue,
            r = this.eValue;
        var o, l, h, p, c, f = this.shapes.length, u = 0;
        if (r === e)
            for (n = 0; n < f; n += 1)
                this.shapes[n].localShapeCollection.releaseShapes(),
                this.shapes[n].shape._mdf = !0,
                this.shapes[n].shape.paths = this.shapes[n].localShapeCollection,
                this._mdf && (this.shapes[n].pathsData.length = 0);
        else if (1 === r && 0 === e || 0 === r && 1 === e) {
            if (this._mdf)
                for (n = 0; n < f; n += 1)
                    this.shapes[n].pathsData.length = 0,
                    this.shapes[n].shape._mdf = !0
        } else {
            var d, m, g = [];
            for (n = 0; n < f; n += 1)
                if ((d = this.shapes[n]).shape._mdf || this._mdf || t || 2 === this.m) {
                    if (l = (i = d.shape.paths)._length,
                    c = 0,
                    !d.shape._mdf && d.pathsData.length)
                        c = d.totalShapeLength;
                    else {
                        for (h = this.releasePathsData(d.pathsData),
                        o = 0; o < l; o += 1)
                            p = bez.getSegmentsLength(i.shapes[o]),
                            h.push(p),
                            c += p.totalLength;
                        d.totalShapeLength = c,
                        d.pathsData = h
                    }
                    u += c,
                    d.shape._mdf = !0
                } else
                    d.shape.paths = d.localShapeCollection;
            var y, v = e, b = r, x = 0;
            for (n = f - 1; n >= 0; n -= 1)
                if ((d = this.shapes[n]).shape._mdf) {
                    for ((m = d.localShapeCollection).releaseShapes(),
                    2 === this.m && f > 1 ? (y = this.calculateShapeEdges(e, r, d.totalShapeLength, x, u),
                    x += d.totalShapeLength) : y = [[v, b]],
                    l = y.length,
                    o = 0; o < l; o += 1) {
                        v = y[o][0],
                        b = y[o][1],
                        g.length = 0,
                        b <= 1 ? g.push({
                            s: d.totalShapeLength * v,
                            e: d.totalShapeLength * b
                        }) : v >= 1 ? g.push({
                            s: d.totalShapeLength * (v - 1),
                            e: d.totalShapeLength * (b - 1)
                        }) : (g.push({
                            s: d.totalShapeLength * v,
                            e: d.totalShapeLength
                        }),
                        g.push({
                            s: 0,
                            e: d.totalShapeLength * (b - 1)
                        }));
                        var S = this.addShapes(d, g[0]);
                        if (g[0].s !== g[0].e) {
                            if (g.length > 1)
                                if (d.shape.paths.shapes[d.shape.paths._length - 1].c) {
                                    var P = S.pop();
                                    this.addPaths(S, m),
                                    S = this.addShapes(d, g[1], P)
                                } else
                                    this.addPaths(S, m),
                                    S = this.addShapes(d, g[1]);
                            this.addPaths(S, m)
                        }
                    }
                    d.shape.paths = m
                }
        }
    }
    ,
    TrimModifier.prototype.addPaths = function(t, e) {
        var r, i = t.length;
        for (r = 0; r < i; r += 1)
            e.addShape(t[r])
    }
    ,
    TrimModifier.prototype.addSegment = function(t, e, r, i, n, s, a) {
        n.setXYAt(e[0], e[1], "o", s),
        n.setXYAt(r[0], r[1], "i", s + 1),
        a && n.setXYAt(t[0], t[1], "v", s),
        n.setXYAt(i[0], i[1], "v", s + 1)
    }
    ,
    TrimModifier.prototype.addSegmentFromArray = function(t, e, r, i) {
        e.setXYAt(t[1], t[5], "o", r),
        e.setXYAt(t[2], t[6], "i", r + 1),
        i && e.setXYAt(t[0], t[4], "v", r),
        e.setXYAt(t[3], t[7], "v", r + 1)
    }
    ,
    TrimModifier.prototype.addShapes = function(t, e, r) {
        var i, n, s, a, o, l, h, p, c = t.pathsData, f = t.shape.paths.shapes, u = t.shape.paths._length, d = 0, m = [], g = !0;
        for (r ? (o = r._length,
        p = r._length) : (r = shapePool.newElement(),
        o = 0,
        p = 0),
        m.push(r),
        i = 0; i < u; i += 1) {
            for (l = c[i].lengths,
            r.c = f[i].c,
            s = f[i].c ? l.length : l.length + 1,
            n = 1; n < s; n += 1)
                if (d + (a = l[n - 1]).addedLength < e.s)
                    d += a.addedLength,
                    r.c = !1;
                else {
                    if (d > e.e) {
                        r.c = !1;
                        break
                    }
                    e.s <= d && e.e >= d + a.addedLength ? (this.addSegment(f[i].v[n - 1], f[i].o[n - 1], f[i].i[n], f[i].v[n], r, o, g),
                    g = !1) : (h = bez.getNewSegment(f[i].v[n - 1], f[i].v[n], f[i].o[n - 1], f[i].i[n], (e.s - d) / a.addedLength, (e.e - d) / a.addedLength, l[n - 1]),
                    this.addSegmentFromArray(h, r, o, g),
                    g = !1,
                    r.c = !1),
                    d += a.addedLength,
                    o += 1
                }
            if (f[i].c && l.length) {
                if (a = l[n - 1],
                d <= e.e) {
                    var y = l[n - 1].addedLength;
                    e.s <= d && e.e >= d + y ? (this.addSegment(f[i].v[n - 1], f[i].o[n - 1], f[i].i[0], f[i].v[0], r, o, g),
                    g = !1) : (h = bez.getNewSegment(f[i].v[n - 1], f[i].v[0], f[i].o[n - 1], f[i].i[0], (e.s - d) / y, (e.e - d) / y, l[n - 1]),
                    this.addSegmentFromArray(h, r, o, g),
                    g = !1,
                    r.c = !1)
                } else
                    r.c = !1;
                d += a.addedLength,
                o += 1
            }
            if (r._length && (r.setXYAt(r.v[p][0], r.v[p][1], "i", p),
            r.setXYAt(r.v[r._length - 1][0], r.v[r._length - 1][1], "o", r._length - 1)),
            d > e.e)
                break;
            i < u - 1 && (r = shapePool.newElement(),
            g = !0,
            m.push(r),
            o = 0)
        }
        return m
    }
    ,
    extendPrototype([ShapeModifier], PuckerAndBloatModifier),
    PuckerAndBloatModifier.prototype.initModifierProperties = function(t, e) {
        this.getValue = this.processKeys,
        this.amount = PropertyFactory.getProp(t, e.a, 0, null, this),
        this._isAnimated = !!this.amount.effectsSequence.length
    }
    ,
    PuckerAndBloatModifier.prototype.processPath = function(t, e) {
        var r = e / 100
          , i = [0, 0]
          , n = t._length
          , s = 0;
        for (s = 0; s < n; s += 1)
            i[0] += t.v[s][0],
            i[1] += t.v[s][1];
        i[0] /= n,
        i[1] /= n;
        var a, o, l, h, p, c, f = shapePool.newElement();
        for (f.c = t.c,
        s = 0; s < n; s += 1)
            a = t.v[s][0] + (i[0] - t.v[s][0]) * r,
            o = t.v[s][1] + (i[1] - t.v[s][1]) * r,
            l = t.o[s][0] + (i[0] - t.o[s][0]) * -r,
            h = t.o[s][1] + (i[1] - t.o[s][1]) * -r,
            p = t.i[s][0] + (i[0] - t.i[s][0]) * -r,
            c = t.i[s][1] + (i[1] - t.i[s][1]) * -r,
            f.setTripleAt(a, o, l, h, p, c, s);
        return f
    }
    ,
    PuckerAndBloatModifier.prototype.processShapes = function(t) {
        var e, r, i, n, s, a, o = this.shapes.length, l = this.amount.v;
        if (0 !== l)
            for (r = 0; r < o; r += 1) {
                if (a = (s = this.shapes[r]).localShapeCollection,
                s.shape._mdf || this._mdf || t)
                    for (a.releaseShapes(),
                    s.shape._mdf = !0,
                    e = s.shape.paths.shapes,
                    n = s.shape.paths._length,
                    i = 0; i < n; i += 1)
                        a.addShape(this.processPath(e[i], l));
                s.shape.paths = s.localShapeCollection
            }
        this.dynamicProperties.length || (this._mdf = !1)
    }
    ;
    var TransformPropertyFactory = function() {
        function t(t, e, r) {
            if (this.elem = t,
            this.frameId = -1,
            this.propType = "transform",
            this.data = e,
            this.v = new Matrix,
            this.pre = new Matrix,
            this.appliedTransformations = 0,
            this.initDynamicPropertyContainer(r || t),
            e.p && e.p.s ? (this.px = PropertyFactory.getProp(t, e.p.x, 0, 0, this),
            this.py = PropertyFactory.getProp(t, e.p.y, 0, 0, this),
            e.p.z && (this.pz = PropertyFactory.getProp(t, e.p.z, 0, 0, this))) : this.p = PropertyFactory.getProp(t, e.p || {
                k: [0, 0, 0]
            }, 1, 0, this),
            e.rx) {
                if (this.rx = PropertyFactory.getProp(t, e.rx, 0, degToRads, this),
                this.ry = PropertyFactory.getProp(t, e.ry, 0, degToRads, this),
                this.rz = PropertyFactory.getProp(t, e.rz, 0, degToRads, this),
                e.or.k[0].ti) {
                    var i, n = e.or.k.length;
                    for (i = 0; i < n; i += 1)
                        e.or.k[i].to = null,
                        e.or.k[i].ti = null
                }
                this.or = PropertyFactory.getProp(t, e.or, 1, degToRads, this),
                this.or.sh = !0
            } else
                this.r = PropertyFactory.getProp(t, e.r || {
                    k: 0
                }, 0, degToRads, this);
            e.sk && (this.sk = PropertyFactory.getProp(t, e.sk, 0, degToRads, this),
            this.sa = PropertyFactory.getProp(t, e.sa, 0, degToRads, this)),
            this.a = PropertyFactory.getProp(t, e.a || {
                k: [0, 0, 0]
            }, 1, 0, this),
            this.s = PropertyFactory.getProp(t, e.s || {
                k: [100, 100, 100]
            }, 1, .01, this),
            e.o ? this.o = PropertyFactory.getProp(t, e.o, 0, .01, t) : this.o = {
                _mdf: !1,
                v: 1
            },
            this._isDirty = !0,
            this.dynamicProperties.length || this.getValue(!0)
        }
        var e = [0, 0];
        return t.prototype = {
            applyToMatrix: function(t) {
                var e = this._mdf;
                this.iterateDynamicProperties(),
                this._mdf = this._mdf || e,
                this.a && t.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]),
                this.s && t.scale(this.s.v[0], this.s.v[1], this.s.v[2]),
                this.sk && t.skewFromAxis(-this.sk.v, this.sa.v),
                this.r ? t.rotate(-this.r.v) : t.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),
                this.data.p.s ? this.data.p.z ? t.translate(this.px.v, this.py.v, -this.pz.v) : t.translate(this.px.v, this.py.v, 0) : t.translate(this.p.v[0], this.p.v[1], -this.p.v[2])
            },
            getValue: function(t) {
                if (this.elem.globalData.frameId !== this.frameId) {
                    if (this._isDirty && (this.precalculateMatrix(),
                    this._isDirty = !1),
                    this.iterateDynamicProperties(),
                    this._mdf || t) {
                        var r;
                        if (this.v.cloneFromProps(this.pre.props),
                        this.appliedTransformations < 1 && this.v.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]),
                        this.appliedTransformations < 2 && this.v.scale(this.s.v[0], this.s.v[1], this.s.v[2]),
                        this.sk && this.appliedTransformations < 3 && this.v.skewFromAxis(-this.sk.v, this.sa.v),
                        this.r && this.appliedTransformations < 4 ? this.v.rotate(-this.r.v) : !this.r && this.appliedTransformations < 4 && this.v.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),
                        this.autoOriented) {
                            var i, n;
                            if (r = this.elem.globalData.frameRate,
                            this.p && this.p.keyframes && this.p.getValueAtTime)
                                this.p._caching.lastFrame + this.p.offsetTime <= this.p.keyframes[0].t ? (i = this.p.getValueAtTime((this.p.keyframes[0].t + .01) / r, 0),
                                n = this.p.getValueAtTime(this.p.keyframes[0].t / r, 0)) : this.p._caching.lastFrame + this.p.offsetTime >= this.p.keyframes[this.p.keyframes.length - 1].t ? (i = this.p.getValueAtTime(this.p.keyframes[this.p.keyframes.length - 1].t / r, 0),
                                n = this.p.getValueAtTime((this.p.keyframes[this.p.keyframes.length - 1].t - .05) / r, 0)) : (i = this.p.pv,
                                n = this.p.getValueAtTime((this.p._caching.lastFrame + this.p.offsetTime - .01) / r, this.p.offsetTime));
                            else if (this.px && this.px.keyframes && this.py.keyframes && this.px.getValueAtTime && this.py.getValueAtTime) {
                                i = [],
                                n = [];
                                var s = this.px
                                  , a = this.py;
                                s._caching.lastFrame + s.offsetTime <= s.keyframes[0].t ? (i[0] = s.getValueAtTime((s.keyframes[0].t + .01) / r, 0),
                                i[1] = a.getValueAtTime((a.keyframes[0].t + .01) / r, 0),
                                n[0] = s.getValueAtTime(s.keyframes[0].t / r, 0),
                                n[1] = a.getValueAtTime(a.keyframes[0].t / r, 0)) : s._caching.lastFrame + s.offsetTime >= s.keyframes[s.keyframes.length - 1].t ? (i[0] = s.getValueAtTime(s.keyframes[s.keyframes.length - 1].t / r, 0),
                                i[1] = a.getValueAtTime(a.keyframes[a.keyframes.length - 1].t / r, 0),
                                n[0] = s.getValueAtTime((s.keyframes[s.keyframes.length - 1].t - .01) / r, 0),
                                n[1] = a.getValueAtTime((a.keyframes[a.keyframes.length - 1].t - .01) / r, 0)) : (i = [s.pv, a.pv],
                                n[0] = s.getValueAtTime((s._caching.lastFrame + s.offsetTime - .01) / r, s.offsetTime),
                                n[1] = a.getValueAtTime((a._caching.lastFrame + a.offsetTime - .01) / r, a.offsetTime))
                            } else
                                i = n = e;
                            this.v.rotate(-Math.atan2(i[1] - n[1], i[0] - n[0]))
                        }
                        this.data.p && this.data.p.s ? this.data.p.z ? this.v.translate(this.px.v, this.py.v, -this.pz.v) : this.v.translate(this.px.v, this.py.v, 0) : this.v.translate(this.p.v[0], this.p.v[1], -this.p.v[2])
                    }
                    this.frameId = this.elem.globalData.frameId
                }
            },
            precalculateMatrix: function() {
                if (!this.a.k && (this.pre.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]),
                this.appliedTransformations = 1,
                !this.s.effectsSequence.length)) {
                    if (this.pre.scale(this.s.v[0], this.s.v[1], this.s.v[2]),
                    this.appliedTransformations = 2,
                    this.sk) {
                        if (this.sk.effectsSequence.length || this.sa.effectsSequence.length)
                            return;
                        this.pre.skewFromAxis(-this.sk.v, this.sa.v),
                        this.appliedTransformations = 3
                    }
                    this.r ? this.r.effectsSequence.length || (this.pre.rotate(-this.r.v),
                    this.appliedTransformations = 4) : this.rz.effectsSequence.length || this.ry.effectsSequence.length || this.rx.effectsSequence.length || this.or.effectsSequence.length || (this.pre.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),
                    this.appliedTransformations = 4)
                }
            },
            autoOrient: function() {}
        },
        extendPrototype([DynamicPropertyContainer], t),
        t.prototype.addDynamicProperty = function(t) {
            this._addDynamicProperty(t),
            this.elem.addDynamicProperty(t),
            this._isDirty = !0
        }
        ,
        t.prototype._addDynamicProperty = DynamicPropertyContainer.prototype.addDynamicProperty,
        {
            getTransformProperty: function(e, r, i) {
                return new t(e,r,i)
            }
        }
    }();
    extendPrototype([ShapeModifier], RepeaterModifier),
    RepeaterModifier.prototype.initModifierProperties = function(t, e) {
        this.getValue = this.processKeys,
        this.c = PropertyFactory.getProp(t, e.c, 0, null, this),
        this.o = PropertyFactory.getProp(t, e.o, 0, null, this),
        this.tr = TransformPropertyFactory.getTransformProperty(t, e.tr, this),
        this.so = PropertyFactory.getProp(t, e.tr.so, 0, .01, this),
        this.eo = PropertyFactory.getProp(t, e.tr.eo, 0, .01, this),
        this.data = e,
        this.dynamicProperties.length || this.getValue(!0),
        this._isAnimated = !!this.dynamicProperties.length,
        this.pMatrix = new Matrix,
        this.rMatrix = new Matrix,
        this.sMatrix = new Matrix,
        this.tMatrix = new Matrix,
        this.matrix = new Matrix
    }
    ,
    RepeaterModifier.prototype.applyTransforms = function(t, e, r, i, n, s) {
        var a = s ? -1 : 1
          , o = i.s.v[0] + (1 - i.s.v[0]) * (1 - n)
          , l = i.s.v[1] + (1 - i.s.v[1]) * (1 - n);
        t.translate(i.p.v[0] * a * n, i.p.v[1] * a * n, i.p.v[2]),
        e.translate(-i.a.v[0], -i.a.v[1], i.a.v[2]),
        e.rotate(-i.r.v * a * n),
        e.translate(i.a.v[0], i.a.v[1], i.a.v[2]),
        r.translate(-i.a.v[0], -i.a.v[1], i.a.v[2]),
        r.scale(s ? 1 / o : o, s ? 1 / l : l),
        r.translate(i.a.v[0], i.a.v[1], i.a.v[2])
    }
    ,
    RepeaterModifier.prototype.init = function(t, e, r, i) {
        for (this.elem = t,
        this.arr = e,
        this.pos = r,
        this.elemsData = i,
        this._currentCopies = 0,
        this._elements = [],
        this._groups = [],
        this.frameId = -1,
        this.initDynamicPropertyContainer(t),
        this.initModifierProperties(t, e[r]); r > 0; )
            r -= 1,
            this._elements.unshift(e[r]);
        this.dynamicProperties.length ? this.k = !0 : this.getValue(!0)
    }
    ,
    RepeaterModifier.prototype.resetElements = function(t) {
        var e, r = t.length;
        for (e = 0; e < r; e += 1)
            t[e]._processed = !1,
            "gr" === t[e].ty && this.resetElements(t[e].it)
    }
    ,
    RepeaterModifier.prototype.cloneElements = function(t) {
        var e = JSON.parse(JSON.stringify(t));
        return this.resetElements(e),
        e
    }
    ,
    RepeaterModifier.prototype.changeGroupRender = function(t, e) {
        var r, i = t.length;
        for (r = 0; r < i; r += 1)
            t[r]._render = e,
            "gr" === t[r].ty && this.changeGroupRender(t[r].it, e)
    }
    ,
    RepeaterModifier.prototype.processShapes = function(t) {
        var e, r, i, n, s, a = !1;
        if (this._mdf || t) {
            var o, l = Math.ceil(this.c.v);
            if (this._groups.length < l) {
                for (; this._groups.length < l; ) {
                    var h = {
                        it: this.cloneElements(this._elements),
                        ty: "gr"
                    };
                    h.it.push({
                        a: {
                            a: 0,
                            ix: 1,
                            k: [0, 0]
                        },
                        nm: "Transform",
                        o: {
                            a: 0,
                            ix: 7,
                            k: 100
                        },
                        p: {
                            a: 0,
                            ix: 2,
                            k: [0, 0]
                        },
                        r: {
                            a: 1,
                            ix: 6,
                            k: [{
                                s: 0,
                                e: 0,
                                t: 0
                            }, {
                                s: 0,
                                e: 0,
                                t: 1
                            }]
                        },
                        s: {
                            a: 0,
                            ix: 3,
                            k: [100, 100]
                        },
                        sa: {
                            a: 0,
                            ix: 5,
                            k: 0
                        },
                        sk: {
                            a: 0,
                            ix: 4,
                            k: 0
                        },
                        ty: "tr"
                    }),
                    this.arr.splice(0, 0, h),
                    this._groups.splice(0, 0, h),
                    this._currentCopies += 1
                }
                this.elem.reloadShapes(),
                a = !0
            }
            for (s = 0,
            i = 0; i <= this._groups.length - 1; i += 1) {
                if (o = s < l,
                this._groups[i]._render = o,
                this.changeGroupRender(this._groups[i].it, o),
                !o) {
                    var p = this.elemsData[i].it
                      , c = p[p.length - 1];
                    0 !== c.transform.op.v ? (c.transform.op._mdf = !0,
                    c.transform.op.v = 0) : c.transform.op._mdf = !1
                }
                s += 1
            }
            this._currentCopies = l;
            var f = this.o.v
              , u = f % 1
              , d = f > 0 ? Math.floor(f) : Math.ceil(f)
              , m = this.pMatrix.props
              , g = this.rMatrix.props
              , y = this.sMatrix.props;
            this.pMatrix.reset(),
            this.rMatrix.reset(),
            this.sMatrix.reset(),
            this.tMatrix.reset(),
            this.matrix.reset();
            var v, b, x = 0;
            if (f > 0) {
                for (; x < d; )
                    this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !1),
                    x += 1;
                u && (this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, u, !1),
                x += u)
            } else if (f < 0) {
                for (; x > d; )
                    this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !0),
                    x -= 1;
                u && (this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, -u, !0),
                x -= u)
            }
            for (i = 1 === this.data.m ? 0 : this._currentCopies - 1,
            n = 1 === this.data.m ? 1 : -1,
            s = this._currentCopies; s; ) {
                if (b = (r = (e = this.elemsData[i].it)[e.length - 1].transform.mProps.v.props).length,
                e[e.length - 1].transform.mProps._mdf = !0,
                e[e.length - 1].transform.op._mdf = !0,
                e[e.length - 1].transform.op.v = 1 === this._currentCopies ? this.so.v : this.so.v + (this.eo.v - this.so.v) * (i / (this._currentCopies - 1)),
                0 !== x) {
                    for ((0 !== i && 1 === n || i !== this._currentCopies - 1 && -1 === n) && this.applyTransforms(this.pMatrix, this.rMatrix, this.sMatrix, this.tr, 1, !1),
                    this.matrix.transform(g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7], g[8], g[9], g[10], g[11], g[12], g[13], g[14], g[15]),
                    this.matrix.transform(y[0], y[1], y[2], y[3], y[4], y[5], y[6], y[7], y[8], y[9], y[10], y[11], y[12], y[13], y[14], y[15]),
                    this.matrix.transform(m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8], m[9], m[10], m[11], m[12], m[13], m[14], m[15]),
                    v = 0; v < b; v += 1)
                        r[v] = this.matrix.props[v];
                    this.matrix.reset()
                } else
                    for (this.matrix.reset(),
                    v = 0; v < b; v += 1)
                        r[v] = this.matrix.props[v];
                x += 1,
                s -= 1,
                i += n
            }
        } else
            for (s = this._currentCopies,
            i = 0,
            n = 1; s; )
                r = (e = this.elemsData[i].it)[e.length - 1].transform.mProps.v.props,
                e[e.length - 1].transform.mProps._mdf = !1,
                e[e.length - 1].transform.op._mdf = !1,
                s -= 1,
                i += n;
        return a
    }
    ,
    RepeaterModifier.prototype.addShape = function() {}
    ,
    extendPrototype([ShapeModifier], RoundCornersModifier),
    RoundCornersModifier.prototype.initModifierProperties = function(t, e) {
        this.getValue = this.processKeys,
        this.rd = PropertyFactory.getProp(t, e.r, 0, null, this),
        this._isAnimated = !!this.rd.effectsSequence.length
    }
    ,
    RoundCornersModifier.prototype.processPath = function(t, e) {
        var r, i = shapePool.newElement();
        i.c = t.c;
        var n, s, a, o, l, h, p, c, f, u, d, m, g = t._length, y = 0;
        for (r = 0; r < g; r += 1)
            n = t.v[r],
            a = t.o[r],
            s = t.i[r],
            n[0] === a[0] && n[1] === a[1] && n[0] === s[0] && n[1] === s[1] ? 0 !== r && r !== g - 1 || t.c ? (o = 0 === r ? t.v[g - 1] : t.v[r - 1],
            h = (l = Math.sqrt(Math.pow(n[0] - o[0], 2) + Math.pow(n[1] - o[1], 2))) ? Math.min(l / 2, e) / l : 0,
            p = d = n[0] + (o[0] - n[0]) * h,
            c = m = n[1] - (n[1] - o[1]) * h,
            f = p - (p - n[0]) * roundCorner,
            u = c - (c - n[1]) * roundCorner,
            i.setTripleAt(p, c, f, u, d, m, y),
            y += 1,
            o = r === g - 1 ? t.v[0] : t.v[r + 1],
            h = (l = Math.sqrt(Math.pow(n[0] - o[0], 2) + Math.pow(n[1] - o[1], 2))) ? Math.min(l / 2, e) / l : 0,
            p = f = n[0] + (o[0] - n[0]) * h,
            c = u = n[1] + (o[1] - n[1]) * h,
            d = p - (p - n[0]) * roundCorner,
            m = c - (c - n[1]) * roundCorner,
            i.setTripleAt(p, c, f, u, d, m, y),
            y += 1) : (i.setTripleAt(n[0], n[1], a[0], a[1], s[0], s[1], y),
            y += 1) : (i.setTripleAt(t.v[r][0], t.v[r][1], t.o[r][0], t.o[r][1], t.i[r][0], t.i[r][1], y),
            y += 1);
        return i
    }
    ,
    RoundCornersModifier.prototype.processShapes = function(t) {
        var e, r, i, n, s, a, o = this.shapes.length, l = this.rd.v;
        if (0 !== l)
            for (r = 0; r < o; r += 1) {
                if (a = (s = this.shapes[r]).localShapeCollection,
                s.shape._mdf || this._mdf || t)
                    for (a.releaseShapes(),
                    s.shape._mdf = !0,
                    e = s.shape.paths.shapes,
                    n = s.shape.paths._length,
                    i = 0; i < n; i += 1)
                        a.addShape(this.processPath(e[i], l));
                s.shape.paths = s.localShapeCollection
            }
        this.dynamicProperties.length || (this._mdf = !1)
    }
    ,
    PolynomialBezier.prototype.point = function(t) {
        return [((this.a[0] * t + this.b[0]) * t + this.c[0]) * t + this.d[0], ((this.a[1] * t + this.b[1]) * t + this.c[1]) * t + this.d[1]]
    }
    ,
    PolynomialBezier.prototype.derivative = function(t) {
        return [(3 * t * this.a[0] + 2 * this.b[0]) * t + this.c[0], (3 * t * this.a[1] + 2 * this.b[1]) * t + this.c[1]]
    }
    ,
    PolynomialBezier.prototype.tangentAngle = function(t) {
        var e = this.derivative(t);
        return Math.atan2(e[1], e[0])
    }
    ,
    PolynomialBezier.prototype.normalAngle = function(t) {
        var e = this.derivative(t);
        return Math.atan2(e[0], e[1])
    }
    ,
    PolynomialBezier.prototype.inflectionPoints = function() {
        var t = this.a[1] * this.b[0] - this.a[0] * this.b[1];
        if (floatZero(t))
            return [];
        var e = -.5 * (this.a[1] * this.c[0] - this.a[0] * this.c[1]) / t
          , r = e * e - 1 / 3 * (this.b[1] * this.c[0] - this.b[0] * this.c[1]) / t;
        if (r < 0)
            return [];
        var i = Math.sqrt(r);
        return floatZero(i) ? i > 0 && i < 1 ? [e] : [] : [e - i, e + i].filter((function(t) {
            return t > 0 && t < 1
        }
        ))
    }
    ,
    PolynomialBezier.prototype.split = function(t) {
        if (t <= 0)
            return [singlePoint(this.points[0]), this];
        if (t >= 1)
            return [this, singlePoint(this.points[this.points.length - 1])];
        var e = lerpPoint(this.points[0], this.points[1], t)
          , r = lerpPoint(this.points[1], this.points[2], t)
          , i = lerpPoint(this.points[2], this.points[3], t)
          , n = lerpPoint(e, r, t)
          , s = lerpPoint(r, i, t)
          , a = lerpPoint(n, s, t);
        return [new PolynomialBezier(this.points[0],e,n,a,!0), new PolynomialBezier(a,s,i,this.points[3],!0)]
    }
    ,
    PolynomialBezier.prototype.bounds = function() {
        return {
            x: extrema(this, 0),
            y: extrema(this, 1)
        }
    }
    ,
    PolynomialBezier.prototype.boundingBox = function() {
        var t = this.bounds();
        return {
            left: t.x.min,
            right: t.x.max,
            top: t.y.min,
            bottom: t.y.max,
            width: t.x.max - t.x.min,
            height: t.y.max - t.y.min,
            cx: (t.x.max + t.x.min) / 2,
            cy: (t.y.max + t.y.min) / 2
        }
    }
    ,
    PolynomialBezier.prototype.intersections = function(t, e, r) {
        void 0 === e && (e = 2),
        void 0 === r && (r = 7);
        var i = [];
        return intersectsImpl(intersectData(this, 0, 1), intersectData(t, 0, 1), 0, e, i, r),
        i
    }
    ,
    PolynomialBezier.shapeSegment = function(t, e) {
        var r = (e + 1) % t.length();
        return new PolynomialBezier(t.v[e],t.o[e],t.i[r],t.v[r],!0)
    }
    ,
    PolynomialBezier.shapeSegmentInverted = function(t, e) {
        var r = (e + 1) % t.length();
        return new PolynomialBezier(t.v[r],t.i[r],t.o[e],t.v[e],!0)
    }
    ,
    extendPrototype([ShapeModifier], ZigZagModifier),
    ZigZagModifier.prototype.initModifierProperties = function(t, e) {
        this.getValue = this.processKeys,
        this.amplitude = PropertyFactory.getProp(t, e.s, 0, null, this),
        this.frequency = PropertyFactory.getProp(t, e.r, 0, null, this),
        this.pointsType = PropertyFactory.getProp(t, e.pt, 0, null, this),
        this._isAnimated = 0 !== this.amplitude.effectsSequence.length || 0 !== this.frequency.effectsSequence.length || 0 !== this.pointsType.effectsSequence.length
    }
    ,
    ZigZagModifier.prototype.processPath = function(t, e, r, i) {
        var n = t._length
          , s = shapePool.newElement();
        if (s.c = t.c,
        t.c || (n -= 1),
        0 === n)
            return s;
        var a = -1
          , o = PolynomialBezier.shapeSegment(t, 0);
        zigZagCorner(s, t, 0, e, r, i, a);
        for (var l = 0; l < n; l += 1)
            a = zigZagSegment(s, o, e, r, i, -a),
            o = l !== n - 1 || t.c ? PolynomialBezier.shapeSegment(t, (l + 1) % n) : null,
            zigZagCorner(s, t, l + 1, e, r, i, a);
        return s
    }
    ,
    ZigZagModifier.prototype.processShapes = function(t) {
        var e, r, i, n, s, a, o = this.shapes.length, l = this.amplitude.v, h = Math.max(0, Math.round(this.frequency.v)), p = this.pointsType.v;
        if (0 !== l)
            for (r = 0; r < o; r += 1) {
                if (a = (s = this.shapes[r]).localShapeCollection,
                s.shape._mdf || this._mdf || t)
                    for (a.releaseShapes(),
                    s.shape._mdf = !0,
                    e = s.shape.paths.shapes,
                    n = s.shape.paths._length,
                    i = 0; i < n; i += 1)
                        a.addShape(this.processPath(e[i], l, h, p));
                s.shape.paths = s.localShapeCollection
            }
        this.dynamicProperties.length || (this._mdf = !1)
    }
    ,
    extendPrototype([ShapeModifier], OffsetPathModifier),
    OffsetPathModifier.prototype.initModifierProperties = function(t, e) {
        this.getValue = this.processKeys,
        this.amount = PropertyFactory.getProp(t, e.a, 0, null, this),
        this.miterLimit = PropertyFactory.getProp(t, e.ml, 0, null, this),
        this.lineJoin = e.lj,
        this._isAnimated = 0 !== this.amount.effectsSequence.length
    }
    ,
    OffsetPathModifier.prototype.processPath = function(t, e, r, i) {
        var n = shapePool.newElement();
        n.c = t.c;
        var s, a, o, l = t.length();
        t.c || (l -= 1);
        var h = [];
        for (s = 0; s < l; s += 1)
            o = PolynomialBezier.shapeSegment(t, s),
            h.push(offsetSegmentSplit(o, e));
        if (!t.c)
            for (s = l - 1; s >= 0; s -= 1)
                o = PolynomialBezier.shapeSegmentInverted(t, s),
                h.push(offsetSegmentSplit(o, e));
        h = pruneIntersections(h);
        var p = null
          , c = null;
        for (s = 0; s < h.length; s += 1) {
            var f = h[s];
            for (c && (p = joinLines(n, c, f[0], r, i)),
            c = f[f.length - 1],
            a = 0; a < f.length; a += 1)
                o = f[a],
                p && pointEqual(o.points[0], p) ? n.setXYAt(o.points[1][0], o.points[1][1], "o", n.length() - 1) : n.setTripleAt(o.points[0][0], o.points[0][1], o.points[1][0], o.points[1][1], o.points[0][0], o.points[0][1], n.length()),
                n.setTripleAt(o.points[3][0], o.points[3][1], o.points[3][0], o.points[3][1], o.points[2][0], o.points[2][1], n.length()),
                p = o.points[3]
        }
        return h.length && joinLines(n, c, h[0][0], r, i),
        n
    }
    ,
    OffsetPathModifier.prototype.processShapes = function(t) {
        var e, r, i, n, s, a, o = this.shapes.length, l = this.amount.v, h = this.miterLimit.v, p = this.lineJoin;
        if (0 !== l)
            for (r = 0; r < o; r += 1) {
                if (a = (s = this.shapes[r]).localShapeCollection,
                s.shape._mdf || this._mdf || t)
                    for (a.releaseShapes(),
                    s.shape._mdf = !0,
                    e = s.shape.paths.shapes,
                    n = s.shape.paths._length,
                    i = 0; i < n; i += 1)
                        a.addShape(this.processPath(e[i], l, p, h));
                s.shape.paths = s.localShapeCollection
            }
        this.dynamicProperties.length || (this._mdf = !1)
    }
    ;
    var FontManager = function() {
        function t(t, e) {
            var r = createTag("span");
            r.setAttribute("aria-hidden", !0),
            r.style.fontFamily = e;
            var i = createTag("span");
            i.innerText = "giItT1WQy@!-/#",
            r.style.position = "absolute",
            r.style.left = "-10000px",
            r.style.top = "-10000px",
            r.style.fontSize = "300px",
            r.style.fontVariant = "normal",
            r.style.fontStyle = "normal",
            r.style.fontWeight = "normal",
            r.style.letterSpacing = "0",
            r.appendChild(i),
            document.body.appendChild(r);
            var n = i.offsetWidth;
            return i.style.fontFamily = function(t) {
                var e, r = t.split(","), i = r.length, n = [];
                for (e = 0; e < i; e += 1)
                    "sans-serif" !== r[e] && "monospace" !== r[e] && n.push(r[e]);
                return n.join(",")
            }(t) + ", " + e,
            {
                node: i,
                w: n,
                parent: r
            }
        }
        function e(t, e) {
            var r, i = document.body && e ? "svg" : "canvas", n = getFontProperties(t);
            if ("svg" === i) {
                var s = createNS("text");
                s.style.fontSize = "100px",
                s.setAttribute("font-family", t.fFamily),
                s.setAttribute("font-style", n.style),
                s.setAttribute("font-weight", n.weight),
                s.textContent = "1",
                t.fClass ? (s.style.fontFamily = "inherit",
                s.setAttribute("class", t.fClass)) : s.style.fontFamily = t.fFamily,
                e.appendChild(s),
                r = s
            } else {
                var a = new OffscreenCanvas(500,500).getContext("2d");
                a.font = n.style + " " + n.weight + " 100px " + t.fFamily,
                r = a
            }
            return {
                measureText: function(t) {
                    return "svg" === i ? (r.textContent = t,
                    r.getComputedTextLength()) : r.measureText(t).width
                }
            }
        }
        var r = {
            w: 0,
            size: 0,
            shapes: [],
            data: {
                shapes: []
            }
        }
          , i = [];
        i = i.concat([2304, 2305, 2306, 2307, 2362, 2363, 2364, 2364, 2366, 2367, 2368, 2369, 2370, 2371, 2372, 2373, 2374, 2375, 2376, 2377, 2378, 2379, 2380, 2381, 2382, 2383, 2387, 2388, 2389, 2390, 2391, 2402, 2403]);
        var n = ["d83cdffb", "d83cdffc", "d83cdffd", "d83cdffe", "d83cdfff"]
          , s = [65039, 8205]
          , a = function() {
            this.fonts = [],
            this.chars = null,
            this.typekitLoaded = 0,
            this.isLoaded = !1,
            this._warned = !1,
            this.initTime = Date.now(),
            this.setIsLoadedBinded = this.setIsLoaded.bind(this),
            this.checkLoadedFontsBinded = this.checkLoadedFonts.bind(this)
        };
        a.isModifier = function(t, e) {
            var r = t.toString(16) + e.toString(16);
            return -1 !== n.indexOf(r)
        }
        ,
        a.isZeroWidthJoiner = function(t, e) {
            return e ? t === s[0] && e === s[1] : t === s[1]
        }
        ,
        a.isCombinedCharacter = function(t) {
            return -1 !== i.indexOf(t)
        }
        ;
        var o = {
            addChars: function(t) {
                if (t) {
                    var e;
                    this.chars || (this.chars = []);
                    var r, i, n = t.length, s = this.chars.length;
                    for (e = 0; e < n; e += 1) {
                        for (r = 0,
                        i = !1; r < s; )
                            this.chars[r].style === t[e].style && this.chars[r].fFamily === t[e].fFamily && this.chars[r].ch === t[e].ch && (i = !0),
                            r += 1;
                        i || (this.chars.push(t[e]),
                        s += 1)
                    }
                }
            },
            addFonts: function(r, i) {
                if (r) {
                    if (this.chars)
                        return this.isLoaded = !0,
                        void (this.fonts = r.list);
                    if (!document.body)
                        return this.isLoaded = !0,
                        r.list.forEach((function(t) {
                            t.helper = e(t),
                            t.cache = {}
                        }
                        )),
                        void (this.fonts = r.list);
                    var n, s = r.list, a = s.length, o = a;
                    for (n = 0; n < a; n += 1) {
                        var l, h, p = !0;
                        if (s[n].loaded = !1,
                        s[n].monoCase = t(s[n].fFamily, "monospace"),
                        s[n].sansCase = t(s[n].fFamily, "sans-serif"),
                        s[n].fPath) {
                            if ("p" === s[n].fOrigin || 3 === s[n].origin) {
                                if ((l = document.querySelectorAll('style[f-forigin="p"][f-family="' + s[n].fFamily + '"], style[f-origin="3"][f-family="' + s[n].fFamily + '"]')).length > 0 && (p = !1),
                                p) {
                                    var c = createTag("style");
                                    c.setAttribute("f-forigin", s[n].fOrigin),
                                    c.setAttribute("f-origin", s[n].origin),
                                    c.setAttribute("f-family", s[n].fFamily),
                                    c.type = "text/css",
                                    c.innerText = "@font-face {font-family: " + s[n].fFamily + "; font-style: normal; src: url('" + s[n].fPath + "');}",
                                    i.appendChild(c)
                                }
                            } else if ("g" === s[n].fOrigin || 1 === s[n].origin) {
                                for (l = document.querySelectorAll('link[f-forigin="g"], link[f-origin="1"]'),
                                h = 0; h < l.length; h += 1)
                                    -1 !== l[h].href.indexOf(s[n].fPath) && (p = !1);
                                if (p) {
                                    var f = createTag("link");
                                    f.setAttribute("f-forigin", s[n].fOrigin),
                                    f.setAttribute("f-origin", s[n].origin),
                                    f.type = "text/css",
                                    f.rel = "stylesheet",
                                    f.href = s[n].fPath,
                                    document.body.appendChild(f)
                                }
                            } else if ("t" === s[n].fOrigin || 2 === s[n].origin) {
                                for (l = document.querySelectorAll('script[f-forigin="t"], script[f-origin="2"]'),
                                h = 0; h < l.length; h += 1)
                                    s[n].fPath === l[h].src && (p = !1);
                                if (p) {
                                    var u = createTag("link");
                                    u.setAttribute("f-forigin", s[n].fOrigin),
                                    u.setAttribute("f-origin", s[n].origin),
                                    u.setAttribute("rel", "stylesheet"),
                                    u.setAttribute("href", s[n].fPath),
                                    i.appendChild(u)
                                }
                            }
                        } else
                            s[n].loaded = !0,
                            o -= 1;
                        s[n].helper = e(s[n], i),
                        s[n].cache = {},
                        this.fonts.push(s[n])
                    }
                    0 === o ? this.isLoaded = !0 : setTimeout(this.checkLoadedFonts.bind(this), 100)
                } else
                    this.isLoaded = !0
            },
            getCharData: function(t, e, i) {
                for (var n = 0, s = this.chars.length; n < s; ) {
                    if (this.chars[n].ch === t && this.chars[n].style === e && this.chars[n].fFamily === i)
                        return this.chars[n];
                    n += 1
                }
                return ("string" == typeof t && 13 !== t.charCodeAt(0) || !t) && console && console.warn && !this._warned && (this._warned = !0,
                console.warn("Missing character from exported characters list: ", t, e, i)),
                r
            },
            getFontByName: function(t) {
                for (var e = 0, r = this.fonts.length; e < r; ) {
                    if (this.fonts[e].fName === t)
                        return this.fonts[e];
                    e += 1
                }
                return this.fonts[0]
            },
            measureText: function(t, e, r) {
                var i = this.getFontByName(e)
                  , n = t.charCodeAt(0);
                if (!i.cache[n + 1]) {
                    var s = i.helper;
                    if (" " === t) {
                        var a = s.measureText("|" + t + "|")
                          , o = s.measureText("||");
                        i.cache[n + 1] = (a - o) / 100
                    } else
                        i.cache[n + 1] = s.measureText(t) / 100
                }
                return i.cache[n + 1] * r
            },
            checkLoadedFonts: function() {
                var t, e, r, i = this.fonts.length, n = i;
                for (t = 0; t < i; t += 1)
                    this.fonts[t].loaded ? n -= 1 : "n" === this.fonts[t].fOrigin || 0 === this.fonts[t].origin ? this.fonts[t].loaded = !0 : (e = this.fonts[t].monoCase.node,
                    r = this.fonts[t].monoCase.w,
                    e.offsetWidth !== r ? (n -= 1,
                    this.fonts[t].loaded = !0) : (e = this.fonts[t].sansCase.node,
                    r = this.fonts[t].sansCase.w,
                    e.offsetWidth !== r && (n -= 1,
                    this.fonts[t].loaded = !0)),
                    this.fonts[t].loaded && (this.fonts[t].sansCase.parent.parentNode.removeChild(this.fonts[t].sansCase.parent),
                    this.fonts[t].monoCase.parent.parentNode.removeChild(this.fonts[t].monoCase.parent)));
                0 !== n && Date.now() - this.initTime < 5e3 ? setTimeout(this.checkLoadedFontsBinded, 20) : setTimeout(this.setIsLoadedBinded, 10)
            },
            setIsLoaded: function() {
                this.isLoaded = !0
            }
        };
        return a.prototype = o,
        a
    }();
    RenderableElement.prototype = {
        initRenderable: function() {
            this.isInRange = !1,
            this.hidden = !1,
            this.isTransparent = !1,
            this.renderableComponents = []
        },
        addRenderableComponent: function(t) {
            -1 === this.renderableComponents.indexOf(t) && this.renderableComponents.push(t)
        },
        removeRenderableComponent: function(t) {
            -1 !== this.renderableComponents.indexOf(t) && this.renderableComponents.splice(this.renderableComponents.indexOf(t), 1)
        },
        prepareRenderableFrame: function(t) {
            this.checkLayerLimits(t)
        },
        checkTransparency: function() {
            this.finalTransform.mProp.o.v <= 0 ? !this.isTransparent && this.globalData.renderConfig.hideOnTransparent && (this.isTransparent = !0,
            this.hide()) : this.isTransparent && (this.isTransparent = !1,
            this.show())
        },
        checkLayerLimits: function(t) {
            this.data.ip - this.data.st <= t && this.data.op - this.data.st > t ? !0 !== this.isInRange && (this.globalData._mdf = !0,
            this._mdf = !0,
            this.isInRange = !0,
            this.show()) : !1 !== this.isInRange && (this.globalData._mdf = !0,
            this.isInRange = !1,
            this.hide())
        },
        renderRenderable: function() {
            var t, e = this.renderableComponents.length;
            for (t = 0; t < e; t += 1)
                this.renderableComponents[t].renderFrame(this._isFirstFrame)
        },
        sourceRectAtTime: function() {
            return {
                top: 0,
                left: 0,
                width: 100,
                height: 100
            }
        },
        getLayerSize: function() {
            return 5 === this.data.ty ? {
                w: this.data.textData.width,
                h: this.data.textData.height
            } : {
                w: this.data.width,
                h: this.data.height
            }
        }
    };
    var getBlendMode = (blendModeEnums = {
        0: "source-over",
        1: "multiply",
        2: "screen",
        3: "overlay",
        4: "darken",
        5: "lighten",
        6: "color-dodge",
        7: "color-burn",
        8: "hard-light",
        9: "soft-light",
        10: "difference",
        11: "exclusion",
        12: "hue",
        13: "saturation",
        14: "color",
        15: "luminosity"
    },
    function(t) {
        return blendModeEnums[t] || ""
    }
    ), blendModeEnums;
    extendPrototype([DynamicPropertyContainer], GroupEffect),
    GroupEffect.prototype.getValue = GroupEffect.prototype.iterateDynamicProperties,
    GroupEffect.prototype.init = function(t, e) {
        var r;
        this.data = t,
        this.effectElements = [],
        this.initDynamicPropertyContainer(e);
        var i, n = this.data.ef.length, s = this.data.ef;
        for (r = 0; r < n; r += 1) {
            switch (i = null,
            s[r].ty) {
            case 0:
                i = new SliderEffect(s[r],e,this);
                break;
            case 1:
                i = new AngleEffect(s[r],e,this);
                break;
            case 2:
                i = new ColorEffect(s[r],e,this);
                break;
            case 3:
                i = new PointEffect(s[r],e,this);
                break;
            case 4:
            case 7:
                i = new CheckboxEffect(s[r],e,this);
                break;
            case 10:
                i = new LayerIndexEffect(s[r],e,this);
                break;
            case 11:
                i = new MaskIndexEffect(s[r],e,this);
                break;
            case 5:
                i = new EffectsManager(s[r],e,this);
                break;
            default:
                i = new NoValueEffect(s[r],e,this)
            }
            i && this.effectElements.push(i)
        }
    }
    ,
    BaseElement.prototype = {
        checkMasks: function() {
            if (!this.data.hasMask)
                return !1;
            for (var t = 0, e = this.data.masksProperties.length; t < e; ) {
                if ("n" !== this.data.masksProperties[t].mode && !1 !== this.data.masksProperties[t].cl)
                    return !0;
                t += 1
            }
            return !1
        },
        initExpressions: function() {
            var t = getExpressionInterfaces();
            if (t) {
                var e = t("layer")
                  , r = t("effects")
                  , i = t("shape")
                  , n = t("text")
                  , s = t("comp");
                this.layerInterface = e(this),
                this.data.hasMask && this.maskManager && this.layerInterface.registerMaskInterface(this.maskManager);
                var a = r.createEffectsInterface(this, this.layerInterface);
                this.layerInterface.registerEffectsInterface(a),
                0 === this.data.ty || this.data.xt ? this.compInterface = s(this) : 4 === this.data.ty ? (this.layerInterface.shapeInterface = i(this.shapesData, this.itemsData, this.layerInterface),
                this.layerInterface.content = this.layerInterface.shapeInterface) : 5 === this.data.ty && (this.layerInterface.textInterface = n(this),
                this.layerInterface.text = this.layerInterface.textInterface)
            }
        },
        setBlendMode: function() {
            var t = getBlendMode(this.data.bm);
            (this.baseElement || this.layerElement).style["mix-blend-mode"] = t
        },
        initBaseData: function(t, e, r) {
            this.globalData = e,
            this.comp = r,
            this.data = t,
            this.layerId = createElementID(),
            this.data.sr || (this.data.sr = 1),
            this.effectsManager = new EffectsManager(this.data,this,this.dynamicProperties)
        },
        getType: function() {
            return this.type
        },
        sourceRectAtTime: function() {}
    },
    FrameElement.prototype = {
        initFrame: function() {
            this._isFirstFrame = !1,
            this.dynamicProperties = [],
            this._mdf = !1
        },
        prepareProperties: function(t, e) {
            var r, i = this.dynamicProperties.length;
            for (r = 0; r < i; r += 1)
                (e || this._isParent && "transform" === this.dynamicProperties[r].propType) && (this.dynamicProperties[r].getValue(),
                this.dynamicProperties[r]._mdf && (this.globalData._mdf = !0,
                this._mdf = !0))
        },
        addDynamicProperty: function(t) {
            -1 === this.dynamicProperties.indexOf(t) && this.dynamicProperties.push(t)
        }
    },
    FootageElement.prototype.prepareFrame = function() {}
    ,
    extendPrototype([RenderableElement, BaseElement, FrameElement], FootageElement),
    FootageElement.prototype.getBaseElement = function() {
        return null
    }
    ,
    FootageElement.prototype.renderFrame = function() {}
    ,
    FootageElement.prototype.destroy = function() {}
    ,
    FootageElement.prototype.initExpressions = function() {
        var t = getExpressionInterfaces();
        if (t) {
            var e = t("footage");
            this.layerInterface = e(this)
        }
    }
    ,
    FootageElement.prototype.getFootageData = function() {
        return this.footageData
    }
    ,
    AudioElement.prototype.prepareFrame = function(t) {
        if (this.prepareRenderableFrame(t, !0),
        this.prepareProperties(t, !0),
        this.tm._placeholder)
            this._currentTime = t / this.data.sr;
        else {
            var e = this.tm.v;
            this._currentTime = e
        }
        this._volume = this.lv.v[0];
        var r = this._volume * this._volumeMultiplier;
        this._previousVolume !== r && (this._previousVolume = r,
        this.audio.volume(r))
    }
    ,
    extendPrototype([RenderableElement, BaseElement, FrameElement], AudioElement),
    AudioElement.prototype.renderFrame = function() {
        this.isInRange && this._canPlay && (this._isPlaying ? (!this.audio.playing() || Math.abs(this._currentTime / this.globalData.frameRate - this.audio.seek()) > .1) && this.audio.seek(this._currentTime / this.globalData.frameRate) : (this.audio.play(),
        this.audio.seek(this._currentTime / this.globalData.frameRate),
        this._isPlaying = !0))
    }
    ,
    AudioElement.prototype.show = function() {}
    ,
    AudioElement.prototype.hide = function() {
        this.audio.pause(),
        this._isPlaying = !1
    }
    ,
    AudioElement.prototype.pause = function() {
        this.audio.pause(),
        this._isPlaying = !1,
        this._canPlay = !1
    }
    ,
    AudioElement.prototype.resume = function() {
        this._canPlay = !0
    }
    ,
    AudioElement.prototype.setRate = function(t) {
        this.audio.rate(t)
    }
    ,
    AudioElement.prototype.volume = function(t) {
        this._volumeMultiplier = t,
        this._previousVolume = t * this._volume,
        this.audio.volume(this._previousVolume)
    }
    ,
    AudioElement.prototype.getBaseElement = function() {
        return null
    }
    ,
    AudioElement.prototype.destroy = function() {}
    ,
    AudioElement.prototype.sourceRectAtTime = function() {}
    ,
    AudioElement.prototype.initExpressions = function() {}
    ,
    BaseRenderer.prototype.checkLayers = function(t) {
        var e, r, i = this.layers.length;
        for (this.completeLayers = !0,
        e = i - 1; e >= 0; e -= 1)
            this.elements[e] || (r = this.layers[e]).ip - r.st <= t - this.layers[e].st && r.op - r.st > t - this.layers[e].st && this.buildItem(e),
            this.completeLayers = !!this.elements[e] && this.completeLayers;
        this.checkPendingElements()
    }
    ,
    BaseRenderer.prototype.createItem = function(t) {
        switch (t.ty) {
        case 2:
            return this.createImage(t);
        case 0:
            return this.createComp(t);
        case 1:
            return this.createSolid(t);
        case 3:
        default:
            return this.createNull(t);
        case 4:
            return this.createShape(t);
        case 5:
            return this.createText(t);
        case 6:
            return this.createAudio(t);
        case 13:
            return this.createCamera(t);
        case 15:
            return this.createFootage(t)
        }
    }
    ,
    BaseRenderer.prototype.createCamera = function() {
        throw new Error("You're using a 3d camera. Try the html renderer.")
    }
    ,
    BaseRenderer.prototype.createAudio = function(t) {
        return new AudioElement(t,this.globalData,this)
    }
    ,
    BaseRenderer.prototype.createFootage = function(t) {
        return new FootageElement(t,this.globalData,this)
    }
    ,
    BaseRenderer.prototype.buildAllItems = function() {
        var t, e = this.layers.length;
        for (t = 0; t < e; t += 1)
            this.buildItem(t);
        this.checkPendingElements()
    }
    ,
    BaseRenderer.prototype.includeLayers = function(t) {
        var e;
        this.completeLayers = !1;
        var r, i = t.length, n = this.layers.length;
        for (e = 0; e < i; e += 1)
            for (r = 0; r < n; ) {
                if (this.layers[r].id === t[e].id) {
                    this.layers[r] = t[e];
                    break
                }
                r += 1
            }
    }
    ,
    BaseRenderer.prototype.setProjectInterface = function(t) {
        this.globalData.projectInterface = t
    }
    ,
    BaseRenderer.prototype.initItems = function() {
        this.globalData.progressiveLoad || this.buildAllItems()
    }
    ,
    BaseRenderer.prototype.buildElementParenting = function(t, e, r) {
        for (var i = this.elements, n = this.layers, s = 0, a = n.length; s < a; )
            n[s].ind == e && (i[s] && !0 !== i[s] ? (r.push(i[s]),
            i[s].setAsParent(),
            void 0 !== n[s].parent ? this.buildElementParenting(t, n[s].parent, r) : t.setHierarchy(r)) : (this.buildItem(s),
            this.addPendingElement(t))),
            s += 1
    }
    ,
    BaseRenderer.prototype.addPendingElement = function(t) {
        this.pendingElements.push(t)
    }
    ,
    BaseRenderer.prototype.searchExtraCompositions = function(t) {
        var e, r = t.length;
        for (e = 0; e < r; e += 1)
            if (t[e].xt) {
                var i = this.createComp(t[e]);
                i.initExpressions(),
                this.globalData.projectInterface.registerComposition(i)
            }
    }
    ,
    BaseRenderer.prototype.getElementById = function(t) {
        var e, r = this.elements.length;
        for (e = 0; e < r; e += 1)
            if (this.elements[e].data.ind === t)
                return this.elements[e];
        return null
    }
    ,
    BaseRenderer.prototype.getElementByPath = function(t) {
        var e, r = t.shift();
        if ("number" == typeof r)
            e = this.elements[r];
        else {
            var i, n = this.elements.length;
            for (i = 0; i < n; i += 1)
                if (this.elements[i].data.nm === r) {
                    e = this.elements[i];
                    break
                }
        }
        return 0 === t.length ? e : e.getElementByPath(t)
    }
    ,
    BaseRenderer.prototype.setupGlobalData = function(t, e) {
        this.globalData.fontManager = new FontManager,
        this.globalData.fontManager.addChars(t.chars),
        this.globalData.fontManager.addFonts(t.fonts, e),
        this.globalData.getAssetData = this.animationItem.getAssetData.bind(this.animationItem),
        this.globalData.getAssetsPath = this.animationItem.getAssetsPath.bind(this.animationItem),
        this.globalData.imageLoader = this.animationItem.imagePreloader,
        this.globalData.audioController = this.animationItem.audioController,
        this.globalData.frameId = 0,
        this.globalData.frameRate = t.fr,
        this.globalData.nm = t.nm,
        this.globalData.compSize = {
            w: t.w,
            h: t.h
        }
    }
    ,
    TransformElement.prototype = {
        initTransform: function() {
            this.finalTransform = {
                mProp: this.data.ks ? TransformPropertyFactory.getTransformProperty(this, this.data.ks, this) : {
                    o: 0
                },
                _matMdf: !1,
                _opMdf: !1,
                mat: new Matrix
            },
            this.data.ao && (this.finalTransform.mProp.autoOriented = !0),
            this.data.ty
        },
        renderTransform: function() {
            if (this.finalTransform._opMdf = this.finalTransform.mProp.o._mdf || this._isFirstFrame,
            this.finalTransform._matMdf = this.finalTransform.mProp._mdf || this._isFirstFrame,
            this.hierarchy) {
                var t, e = this.finalTransform.mat, r = 0, i = this.hierarchy.length;
                if (!this.finalTransform._matMdf)
                    for (; r < i; ) {
                        if (this.hierarchy[r].finalTransform.mProp._mdf) {
                            this.finalTransform._matMdf = !0;
                            break
                        }
                        r += 1
                    }
                if (this.finalTransform._matMdf)
                    for (t = this.finalTransform.mProp.v.props,
                    e.cloneFromProps(t),
                    r = 0; r < i; r += 1)
                        t = this.hierarchy[r].finalTransform.mProp.v.props,
                        e.transform(t[0], t[1], t[2], t[3], t[4], t[5], t[6], t[7], t[8], t[9], t[10], t[11], t[12], t[13], t[14], t[15])
            }
        },
        globalToLocal: function(t) {
            var e = [];
            e.push(this.finalTransform);
            for (var r, i = !0, n = this.comp; i; )
                n.finalTransform ? (n.data.hasMask && e.splice(0, 0, n.finalTransform),
                n = n.comp) : i = !1;
            var s, a = e.length;
            for (r = 0; r < a; r += 1)
                s = e[r].mat.applyToPointArray(0, 0, 0),
                t = [t[0] - s[0], t[1] - s[1], 0];
            return t
        },
        mHelper: new Matrix
    },
    MaskElement.prototype.getMaskProperty = function(t) {
        return this.viewData[t].prop
    }
    ,
    MaskElement.prototype.renderFrame = function(t) {
        var e, r = this.element.finalTransform.mat, i = this.masksProperties.length;
        for (e = 0; e < i; e += 1)
            if ((this.viewData[e].prop._mdf || t) && this.drawPath(this.masksProperties[e], this.viewData[e].prop.v, this.viewData[e]),
            (this.viewData[e].op._mdf || t) && this.viewData[e].elem.setAttribute("fill-opacity", this.viewData[e].op.v),
            "n" !== this.masksProperties[e].mode && (this.viewData[e].invRect && (this.element.finalTransform.mProp._mdf || t) && this.viewData[e].invRect.setAttribute("transform", r.getInverseMatrix().to2dCSS()),
            this.storedData[e].x && (this.storedData[e].x._mdf || t))) {
                var n = this.storedData[e].expan;
                this.storedData[e].x.v < 0 ? ("erode" !== this.storedData[e].lastOperator && (this.storedData[e].lastOperator = "erode",
                this.storedData[e].elem.setAttribute("filter", "url(" + getLocationHref() + "#" + this.storedData[e].filterId + ")")),
                n.setAttribute("radius", -this.storedData[e].x.v)) : ("dilate" !== this.storedData[e].lastOperator && (this.storedData[e].lastOperator = "dilate",
                this.storedData[e].elem.setAttribute("filter", null)),
                this.storedData[e].elem.setAttribute("stroke-width", 2 * this.storedData[e].x.v))
            }
    }
    ,
    MaskElement.prototype.getMaskelement = function() {
        return this.maskElement
    }
    ,
    MaskElement.prototype.createLayerSolidPath = function() {
        var t = "M0,0 ";
        return t += " h" + this.globalData.compSize.w,
        t += " v" + this.globalData.compSize.h,
        t += " h-" + this.globalData.compSize.w,
        t += " v-" + this.globalData.compSize.h + " "
    }
    ,
    MaskElement.prototype.drawPath = function(t, e, r) {
        var i, n, s = " M" + e.v[0][0] + "," + e.v[0][1];
        for (n = e._length,
        i = 1; i < n; i += 1)
            s += " C" + e.o[i - 1][0] + "," + e.o[i - 1][1] + " " + e.i[i][0] + "," + e.i[i][1] + " " + e.v[i][0] + "," + e.v[i][1];
        if (e.c && n > 1 && (s += " C" + e.o[i - 1][0] + "," + e.o[i - 1][1] + " " + e.i[0][0] + "," + e.i[0][1] + " " + e.v[0][0] + "," + e.v[0][1]),
        r.lastPath !== s) {
            var a = "";
            r.elem && (e.c && (a = t.inv ? this.solidPath + s : s),
            r.elem.setAttribute("d", a)),
            r.lastPath = s
        }
    }
    ,
    MaskElement.prototype.destroy = function() {
        this.element = null,
        this.globalData = null,
        this.maskElement = null,
        this.data = null,
        this.masksProperties = null
    }
    ;
    var filtersFactory = function() {
        var t = {
            createFilter: function(t, e) {
                var r = createNS("filter");
                return r.setAttribute("id", t),
                !0 !== e && (r.setAttribute("filterUnits", "objectBoundingBox"),
                r.setAttribute("x", "0%"),
                r.setAttribute("y", "0%"),
                r.setAttribute("width", "100%"),
                r.setAttribute("height", "100%")),
                r
            },
            createAlphaToLuminanceFilter: function() {
                var t = createNS("feColorMatrix");
                return t.setAttribute("type", "matrix"),
                t.setAttribute("color-interpolation-filters", "sRGB"),
                t.setAttribute("values", "0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 1"),
                t
            }
        };
        return t
    }()
      , featureSupport = function() {
        var t = {
            maskType: !0,
            svgLumaHidden: !0,
            offscreenCanvas: "undefined" != typeof OffscreenCanvas
        };
        return (/MSIE 10/i.test(navigator.userAgent) || /MSIE 9/i.test(navigator.userAgent) || /rv:11.0/i.test(navigator.userAgent) || /Edge\/\d./i.test(navigator.userAgent)) && (t.maskType = !1),
        /firefox/i.test(navigator.userAgent) && (t.svgLumaHidden = !1),
        t
    }()
      , registeredEffects = {}
      , idPrefix = "filter_result_";
    SVGEffects.prototype.renderFrame = function(t) {
        var e, r = this.filters.length;
        for (e = 0; e < r; e += 1)
            this.filters[e].renderFrame(t)
    }
    ,
    SVGBaseElement.prototype = {
        initRendererElement: function() {
            this.layerElement = createNS("g")
        },
        createContainerElements: function() {
            this.matteElement = createNS("g"),
            this.transformedElement = this.layerElement,
            this.maskedElement = this.layerElement,
            this._sizeChanged = !1;
            var t = null;
            if (this.data.td) {
                this.matteMasks = {};
                var e = createNS("g");
                e.setAttribute("id", this.layerId),
                e.appendChild(this.layerElement),
                t = e,
                this.globalData.defs.appendChild(e)
            } else
                this.data.tt ? (this.matteElement.appendChild(this.layerElement),
                t = this.matteElement,
                this.baseElement = this.matteElement) : this.baseElement = this.layerElement;
            if (this.data.ln && this.layerElement.setAttribute("id", this.data.ln),
            this.data.cl && this.layerElement.setAttribute("class", this.data.cl),
            0 === this.data.ty && !this.data.hd) {
                var r = createNS("clipPath")
                  , i = createNS("path");
                i.setAttribute("d", "M0,0 L" + this.data.w + ",0 L" + this.data.w + "," + this.data.h + " L0," + this.data.h + "z");
                var n = createElementID();
                if (r.setAttribute("id", n),
                r.appendChild(i),
                this.globalData.defs.appendChild(r),
                this.checkMasks()) {
                    var s = createNS("g");
                    s.setAttribute("clip-path", "url(" + getLocationHref() + "#" + n + ")"),
                    s.appendChild(this.layerElement),
                    this.transformedElement = s,
                    t ? t.appendChild(this.transformedElement) : this.baseElement = this.transformedElement
                } else
                    this.layerElement.setAttribute("clip-path", "url(" + getLocationHref() + "#" + n + ")")
            }
            0 !== this.data.bm && this.setBlendMode()
        },
        renderElement: function() {
            this.finalTransform._matMdf && this.transformedElement.setAttribute("transform", this.finalTransform.mat.to2dCSS()),
            this.finalTransform._opMdf && this.transformedElement.setAttribute("opacity", this.finalTransform.mProp.o.v)
        },
        destroyBaseElement: function() {
            this.layerElement = null,
            this.matteElement = null,
            this.maskManager.destroy()
        },
        getBaseElement: function() {
            return this.data.hd ? null : this.baseElement
        },
        createRenderableComponents: function() {
            this.maskManager = new MaskElement(this.data,this,this.globalData),
            this.renderableEffectsManager = new SVGEffects(this)
        },
        getMatte: function(t) {
            if (this.matteMasks || (this.matteMasks = {}),
            !this.matteMasks[t]) {
                var e, r, i, n, s = this.layerId + "_" + t;
                if (1 === t || 3 === t) {
                    var a = createNS("mask");
                    a.setAttribute("id", s),
                    a.setAttribute("mask-type", 3 === t ? "luminance" : "alpha"),
                    (i = createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + this.layerId),
                    a.appendChild(i),
                    this.globalData.defs.appendChild(a),
                    featureSupport.maskType || 1 !== t || (a.setAttribute("mask-type", "luminance"),
                    e = createElementID(),
                    r = filtersFactory.createFilter(e),
                    this.globalData.defs.appendChild(r),
                    r.appendChild(filtersFactory.createAlphaToLuminanceFilter()),
                    (n = createNS("g")).appendChild(i),
                    a.appendChild(n),
                    n.setAttribute("filter", "url(" + getLocationHref() + "#" + e + ")"))
                } else if (2 === t) {
                    var o = createNS("mask");
                    o.setAttribute("id", s),
                    o.setAttribute("mask-type", "alpha");
                    var l = createNS("g");
                    o.appendChild(l),
                    e = createElementID(),
                    r = filtersFactory.createFilter(e);
                    var h = createNS("feComponentTransfer");
                    h.setAttribute("in", "SourceGraphic"),
                    r.appendChild(h);
                    var p = createNS("feFuncA");
                    p.setAttribute("type", "table"),
                    p.setAttribute("tableValues", "1.0 0.0"),
                    h.appendChild(p),
                    this.globalData.defs.appendChild(r);
                    var c = createNS("rect");
                    c.setAttribute("width", this.comp.data.w),
                    c.setAttribute("height", this.comp.data.h),
                    c.setAttribute("x", "0"),
                    c.setAttribute("y", "0"),
                    c.setAttribute("fill", "#ffffff"),
                    c.setAttribute("opacity", "0"),
                    l.setAttribute("filter", "url(" + getLocationHref() + "#" + e + ")"),
                    l.appendChild(c),
                    (i = createNS("use")).setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + this.layerId),
                    l.appendChild(i),
                    featureSupport.maskType || (o.setAttribute("mask-type", "luminance"),
                    r.appendChild(filtersFactory.createAlphaToLuminanceFilter()),
                    n = createNS("g"),
                    l.appendChild(c),
                    n.appendChild(this.layerElement),
                    l.appendChild(n)),
                    this.globalData.defs.appendChild(o)
                }
                this.matteMasks[t] = s
            }
            return this.matteMasks[t]
        },
        setMatte: function(t) {
            this.matteElement && this.matteElement.setAttribute("mask", "url(" + getLocationHref() + "#" + t + ")")
        }
    },
    HierarchyElement.prototype = {
        initHierarchy: function() {
            this.hierarchy = [],
            this._isParent = !1,
            this.checkParenting()
        },
        setHierarchy: function(t) {
            this.hierarchy = t
        },
        setAsParent: function() {
            this._isParent = !0
        },
        checkParenting: function() {
            void 0 !== this.data.parent && this.comp.buildElementParenting(this, this.data.parent, [])
        }
    },
    extendPrototype([RenderableElement, createProxyFunction({
        initElement: function(t, e, r) {
            this.initFrame(),
            this.initBaseData(t, e, r),
            this.initTransform(t, e, r),
            this.initHierarchy(),
            this.initRenderable(),
            this.initRendererElement(),
            this.createContainerElements(),
            this.createRenderableComponents(),
            this.createContent(),
            this.hide()
        },
        hide: function() {
            this.hidden || this.isInRange && !this.isTransparent || ((this.baseElement || this.layerElement).style.display = "none",
            this.hidden = !0)
        },
        show: function() {
            this.isInRange && !this.isTransparent && (this.data.hd || ((this.baseElement || this.layerElement).style.display = "block"),
            this.hidden = !1,
            this._isFirstFrame = !0)
        },
        renderFrame: function() {
            this.data.hd || this.hidden || (this.renderTransform(),
            this.renderRenderable(),
            this.renderElement(),
            this.renderInnerContent(),
            this._isFirstFrame && (this._isFirstFrame = !1))
        },
        renderInnerContent: function() {},
        prepareFrame: function(t) {
            this._mdf = !1,
            this.prepareRenderableFrame(t),
            this.prepareProperties(t, this.isInRange),
            this.checkTransparency()
        },
        destroy: function() {
            this.innerElem = null,
            this.destroyBaseElement()
        }
    })], RenderableDOMElement),
    extendPrototype([BaseElement, TransformElement, SVGBaseElement, HierarchyElement, FrameElement, RenderableDOMElement], IImageElement),
    IImageElement.prototype.createContent = function() {
        var t = this.globalData.getAssetsPath(this.assetData);
        this.innerElem = createNS("image"),
        this.innerElem.setAttribute("width", this.assetData.w + "px"),
        this.innerElem.setAttribute("height", this.assetData.h + "px"),
        this.innerElem.setAttribute("preserveAspectRatio", this.assetData.pr || this.globalData.renderConfig.imagePreserveAspectRatio),
        this.innerElem.setAttributeNS("http://www.w3.org/1999/xlink", "href", t),
        this.layerElement.appendChild(this.innerElem)
    }
    ,
    IImageElement.prototype.sourceRectAtTime = function() {
        return this.sourceRect
    }
    ,
    IShapeElement.prototype = {
        addShapeToModifiers: function(t) {
            var e, r = this.shapeModifiers.length;
            for (e = 0; e < r; e += 1)
                this.shapeModifiers[e].addShape(t)
        },
        isShapeInAnimatedModifiers: function(t) {
            for (var e = this.shapeModifiers.length; 0 < e; )
                if (this.shapeModifiers[0].isAnimatedWithShape(t))
                    return !0;
            return !1
        },
        renderModifiers: function() {
            if (this.shapeModifiers.length) {
                var t, e = this.shapes.length;
                for (t = 0; t < e; t += 1)
                    this.shapes[t].sh.reset();
                for (t = (e = this.shapeModifiers.length) - 1; t >= 0 && !this.shapeModifiers[t].processShapes(this._isFirstFrame); t -= 1)
                    ;
            }
        },
        searchProcessedElement: function(t) {
            for (var e = this.processedElements, r = 0, i = e.length; r < i; ) {
                if (e[r].elem === t)
                    return e[r].pos;
                r += 1
            }
            return 0
        },
        addProcessedElement: function(t, e) {
            for (var r = this.processedElements, i = r.length; i; )
                if (r[i -= 1].elem === t)
                    return void (r[i].pos = e);
            r.push(new ProcessedElement(t,e))
        },
        prepareFrame: function(t) {
            this.prepareRenderableFrame(t),
            this.prepareProperties(t, this.isInRange)
        }
    };
    var lineCapEnum = {
        1: "butt",
        2: "round",
        3: "square"
    }
      , lineJoinEnum = {
        1: "miter",
        2: "round",
        3: "bevel"
    };
    SVGShapeData.prototype.setAsAnimated = function() {
        this._isAnimated = !0
    }
    ,
    SVGStyleData.prototype.reset = function() {
        this.d = "",
        this._mdf = !1
    }
    ,
    DashProperty.prototype.getValue = function(t) {
        if ((this.elem.globalData.frameId !== this.frameId || t) && (this.frameId = this.elem.globalData.frameId,
        this.iterateDynamicProperties(),
        this._mdf = this._mdf || t,
        this._mdf)) {
            var e = 0
              , r = this.dataProps.length;
            for ("svg" === this.renderer && (this.dashStr = ""),
            e = 0; e < r; e += 1)
                "o" !== this.dataProps[e].n ? "svg" === this.renderer ? this.dashStr += " " + this.dataProps[e].p.v : this.dashArray[e] = this.dataProps[e].p.v : this.dashoffset[0] = this.dataProps[e].p.v
        }
    }
    ,
    extendPrototype([DynamicPropertyContainer], DashProperty),
    extendPrototype([DynamicPropertyContainer], SVGStrokeStyleData),
    extendPrototype([DynamicPropertyContainer], SVGFillStyleData),
    extendPrototype([DynamicPropertyContainer], SVGNoStyleData),
    GradientProperty.prototype.comparePoints = function(t, e) {
        for (var r = 0, i = this.o.length / 2; r < i; ) {
            if (Math.abs(t[4 * r] - t[4 * e + 2 * r]) > .01)
                return !1;
            r += 1
        }
        return !0
    }
    ,
    GradientProperty.prototype.checkCollapsable = function() {
        if (this.o.length / 2 != this.c.length / 4)
            return !1;
        if (this.data.k.k[0].s)
            for (var t = 0, e = this.data.k.k.length; t < e; ) {
                if (!this.comparePoints(this.data.k.k[t].s, this.data.p))
                    return !1;
                t += 1
            }
        else if (!this.comparePoints(this.data.k.k, this.data.p))
            return !1;
        return !0
    }
    ,
    GradientProperty.prototype.getValue = function(t) {
        if (this.prop.getValue(),
        this._mdf = !1,
        this._cmdf = !1,
        this._omdf = !1,
        this.prop._mdf || t) {
            var e, r, i, n = 4 * this.data.p;
            for (e = 0; e < n; e += 1)
                r = e % 4 == 0 ? 100 : 255,
                i = Math.round(this.prop.v[e] * r),
                this.c[e] !== i && (this.c[e] = i,
                this._cmdf = !t);
            if (this.o.length)
                for (n = this.prop.v.length,
                e = 4 * this.data.p; e < n; e += 1)
                    r = e % 2 == 0 ? 100 : 1,
                    i = e % 2 == 0 ? Math.round(100 * this.prop.v[e]) : this.prop.v[e],
                    this.o[e - 4 * this.data.p] !== i && (this.o[e - 4 * this.data.p] = i,
                    this._omdf = !t);
            this._mdf = !t
        }
    }
    ,
    extendPrototype([DynamicPropertyContainer], GradientProperty),
    SVGGradientFillStyleData.prototype.initGradientData = function(t, e, r) {
        this.o = PropertyFactory.getProp(t, e.o, 0, .01, this),
        this.s = PropertyFactory.getProp(t, e.s, 1, null, this),
        this.e = PropertyFactory.getProp(t, e.e, 1, null, this),
        this.h = PropertyFactory.getProp(t, e.h || {
            k: 0
        }, 0, .01, this),
        this.a = PropertyFactory.getProp(t, e.a || {
            k: 0
        }, 0, degToRads, this),
        this.g = new GradientProperty(t,e.g,this),
        this.style = r,
        this.stops = [],
        this.setGradientData(r.pElem, e),
        this.setGradientOpacity(e, r),
        this._isAnimated = !!this._isAnimated
    }
    ,
    SVGGradientFillStyleData.prototype.setGradientData = function(t, e) {
        var r = createElementID()
          , i = createNS(1 === e.t ? "linearGradient" : "radialGradient");
        i.setAttribute("id", r),
        i.setAttribute("spreadMethod", "pad"),
        i.setAttribute("gradientUnits", "userSpaceOnUse");
        var n, s, a, o = [];
        for (a = 4 * e.g.p,
        s = 0; s < a; s += 4)
            n = createNS("stop"),
            i.appendChild(n),
            o.push(n);
        t.setAttribute("gf" === e.ty ? "fill" : "stroke", "url(" + getLocationHref() + "#" + r + ")"),
        this.gf = i,
        this.cst = o
    }
    ,
    SVGGradientFillStyleData.prototype.setGradientOpacity = function(t, e) {
        if (this.g._hasOpacity && !this.g._collapsable) {
            var r, i, n, s = createNS("mask"), a = createNS("path");
            s.appendChild(a);
            var o = createElementID()
              , l = createElementID();
            s.setAttribute("id", l);
            var h = createNS(1 === t.t ? "linearGradient" : "radialGradient");
            h.setAttribute("id", o),
            h.setAttribute("spreadMethod", "pad"),
            h.setAttribute("gradientUnits", "userSpaceOnUse"),
            n = t.g.k.k[0].s ? t.g.k.k[0].s.length : t.g.k.k.length;
            var p = this.stops;
            for (i = 4 * t.g.p; i < n; i += 2)
                (r = createNS("stop")).setAttribute("stop-color", "rgb(255,255,255)"),
                h.appendChild(r),
                p.push(r);
            a.setAttribute("gf" === t.ty ? "fill" : "stroke", "url(" + getLocationHref() + "#" + o + ")"),
            "gs" === t.ty && (a.setAttribute("stroke-linecap", lineCapEnum[t.lc || 2]),
            a.setAttribute("stroke-linejoin", lineJoinEnum[t.lj || 2]),
            1 === t.lj && a.setAttribute("stroke-miterlimit", t.ml)),
            this.of = h,
            this.ms = s,
            this.ost = p,
            this.maskId = l,
            e.msElem = a
        }
    }
    ,
    extendPrototype([DynamicPropertyContainer], SVGGradientFillStyleData),
    extendPrototype([SVGGradientFillStyleData, DynamicPropertyContainer], SVGGradientStrokeStyleData);
    var buildShapeString = function(t, e, r, i) {
        if (0 === e)
            return "";
        var n, s = t.o, a = t.i, o = t.v, l = " M" + i.applyToPointStringified(o[0][0], o[0][1]);
        for (n = 1; n < e; n += 1)
            l += " C" + i.applyToPointStringified(s[n - 1][0], s[n - 1][1]) + " " + i.applyToPointStringified(a[n][0], a[n][1]) + " " + i.applyToPointStringified(o[n][0], o[n][1]);
        return r && e && (l += " C" + i.applyToPointStringified(s[n - 1][0], s[n - 1][1]) + " " + i.applyToPointStringified(a[0][0], a[0][1]) + " " + i.applyToPointStringified(o[0][0], o[0][1]),
        l += "z"),
        l
    }
      , SVGElementsRenderer = function() {
        function t(t, e, r) {
            (r || e.transform.op._mdf) && e.transform.container.setAttribute("opacity", e.transform.op.v),
            (r || e.transform.mProps._mdf) && e.transform.container.setAttribute("transform", e.transform.mProps.v.to2dCSS())
        }
        function e() {}
        function r(t, e, r) {
            var i, n, s, a, h, p, c, f, u, d, m, g = e.styles.length, y = e.lvl;
            for (p = 0; p < g; p += 1) {
                if (a = e.sh._mdf || r,
                e.styles[p].lvl < y) {
                    for (f = l.reset(),
                    d = y - e.styles[p].lvl,
                    m = e.transformers.length - 1; !a && d > 0; )
                        a = e.transformers[m].mProps._mdf || a,
                        d -= 1,
                        m -= 1;
                    if (a)
                        for (d = y - e.styles[p].lvl,
                        m = e.transformers.length - 1; d > 0; )
                            u = e.transformers[m].mProps.v.props,
                            f.transform(u[0], u[1], u[2], u[3], u[4], u[5], u[6], u[7], u[8], u[9], u[10], u[11], u[12], u[13], u[14], u[15]),
                            d -= 1,
                            m -= 1
                } else
                    f = o;
                if (n = (c = e.sh.paths)._length,
                a) {
                    for (s = "",
                    i = 0; i < n; i += 1)
                        (h = c.shapes[i]) && h._length && (s += buildShapeString(h, h._length, h.c, f));
                    e.caches[p] = s
                } else
                    s = e.caches[p];
                e.styles[p].d += !0 === t.hd ? "" : s,
                e.styles[p]._mdf = a || e.styles[p]._mdf
            }
        }
        function i(t, e, r) {
            var i = e.style;
            (e.c._mdf || r) && i.pElem.setAttribute("fill", "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"),
            (e.o._mdf || r) && i.pElem.setAttribute("fill-opacity", e.o.v)
        }
        function n(t, e, r) {
            s(t, e, r),
            a(t, e, r)
        }
        function s(t, e, r) {
            var i, n, s, a, o, l = e.gf, h = e.g._hasOpacity, p = e.s.v, c = e.e.v;
            if (e.o._mdf || r) {
                var f = "gf" === t.ty ? "fill-opacity" : "stroke-opacity";
                e.style.pElem.setAttribute(f, e.o.v)
            }
            if (e.s._mdf || r) {
                var u = 1 === t.t ? "x1" : "cx"
                  , d = "x1" === u ? "y1" : "cy";
                l.setAttribute(u, p[0]),
                l.setAttribute(d, p[1]),
                h && !e.g._collapsable && (e.of.setAttribute(u, p[0]),
                e.of.setAttribute(d, p[1]))
            }
            if (e.g._cmdf || r) {
                i = e.cst;
                var m = e.g.c;
                for (s = i.length,
                n = 0; n < s; n += 1)
                    (a = i[n]).setAttribute("offset", m[4 * n] + "%"),
                    a.setAttribute("stop-color", "rgb(" + m[4 * n + 1] + "," + m[4 * n + 2] + "," + m[4 * n + 3] + ")")
            }
            if (h && (e.g._omdf || r)) {
                var g = e.g.o;
                for (s = (i = e.g._collapsable ? e.cst : e.ost).length,
                n = 0; n < s; n += 1)
                    a = i[n],
                    e.g._collapsable || a.setAttribute("offset", g[2 * n] + "%"),
                    a.setAttribute("stop-opacity", g[2 * n + 1])
            }
            if (1 === t.t)
                (e.e._mdf || r) && (l.setAttribute("x2", c[0]),
                l.setAttribute("y2", c[1]),
                h && !e.g._collapsable && (e.of.setAttribute("x2", c[0]),
                e.of.setAttribute("y2", c[1])));
            else if ((e.s._mdf || e.e._mdf || r) && (o = Math.sqrt(Math.pow(p[0] - c[0], 2) + Math.pow(p[1] - c[1], 2)),
            l.setAttribute("r", o),
            h && !e.g._collapsable && e.of.setAttribute("r", o)),
            e.e._mdf || e.h._mdf || e.a._mdf || r) {
                o || (o = Math.sqrt(Math.pow(p[0] - c[0], 2) + Math.pow(p[1] - c[1], 2)));
                var y = Math.atan2(c[1] - p[1], c[0] - p[0])
                  , v = e.h.v;
                v >= 1 ? v = .99 : v <= -1 && (v = -.99);
                var b = o * v
                  , x = Math.cos(y + e.a.v) * b + p[0]
                  , S = Math.sin(y + e.a.v) * b + p[1];
                l.setAttribute("fx", x),
                l.setAttribute("fy", S),
                h && !e.g._collapsable && (e.of.setAttribute("fx", x),
                e.of.setAttribute("fy", S))
            }
        }
        function a(t, e, r) {
            var i = e.style
              , n = e.d;
            n && (n._mdf || r) && n.dashStr && (i.pElem.setAttribute("stroke-dasharray", n.dashStr),
            i.pElem.setAttribute("stroke-dashoffset", n.dashoffset[0])),
            e.c && (e.c._mdf || r) && i.pElem.setAttribute("stroke", "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"),
            (e.o._mdf || r) && i.pElem.setAttribute("stroke-opacity", e.o.v),
            (e.w._mdf || r) && (i.pElem.setAttribute("stroke-width", e.w.v),
            i.msElem && i.msElem.setAttribute("stroke-width", e.w.v))
        }
        var o = new Matrix
          , l = new Matrix;
        return {
            createRenderFunction: function(o) {
                switch (o.ty) {
                case "fl":
                    return i;
                case "gf":
                    return s;
                case "gs":
                    return n;
                case "st":
                    return a;
                case "sh":
                case "el":
                case "rc":
                case "sr":
                    return r;
                case "tr":
                    return t;
                case "no":
                    return e;
                default:
                    return null
                }
            }
        }
    }();
    extendPrototype([BaseElement, TransformElement, SVGBaseElement, IShapeElement, HierarchyElement, FrameElement, RenderableDOMElement], SVGShapeElement),
    SVGShapeElement.prototype.initSecondaryElement = function() {}
    ,
    SVGShapeElement.prototype.identityMatrix = new Matrix,
    SVGShapeElement.prototype.buildExpressionInterface = function() {}
    ,
    SVGShapeElement.prototype.createContent = function() {
        this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.layerElement, 0, [], !0),
        this.filterUniqueShapes()
    }
    ,
    SVGShapeElement.prototype.filterUniqueShapes = function() {
        var t, e, r, i, n = this.shapes.length, s = this.stylesList.length, a = [], o = !1;
        for (r = 0; r < s; r += 1) {
            for (i = this.stylesList[r],
            o = !1,
            a.length = 0,
            t = 0; t < n; t += 1)
                -1 !== (e = this.shapes[t]).styles.indexOf(i) && (a.push(e),
                o = e._isAnimated || o);
            a.length > 1 && o && this.setShapesAsAnimated(a)
        }
    }
    ,
    SVGShapeElement.prototype.setShapesAsAnimated = function(t) {
        var e, r = t.length;
        for (e = 0; e < r; e += 1)
            t[e].setAsAnimated()
    }
    ,
    SVGShapeElement.prototype.createStyleElement = function(t, e) {
        var r, i = new SVGStyleData(t,e), n = i.pElem;
        return "st" === t.ty ? r = new SVGStrokeStyleData(this,t,i) : "fl" === t.ty ? r = new SVGFillStyleData(this,t,i) : "gf" === t.ty || "gs" === t.ty ? (r = new ("gf" === t.ty ? SVGGradientFillStyleData : SVGGradientStrokeStyleData)(this,t,i),
        this.globalData.defs.appendChild(r.gf),
        r.maskId && (this.globalData.defs.appendChild(r.ms),
        this.globalData.defs.appendChild(r.of),
        n.setAttribute("mask", "url(" + getLocationHref() + "#" + r.maskId + ")"))) : "no" === t.ty && (r = new SVGNoStyleData(this,t,i)),
        "st" !== t.ty && "gs" !== t.ty || (n.setAttribute("stroke-linecap", lineCapEnum[t.lc || 2]),
        n.setAttribute("stroke-linejoin", lineJoinEnum[t.lj || 2]),
        n.setAttribute("fill-opacity", "0"),
        1 === t.lj && n.setAttribute("stroke-miterlimit", t.ml)),
        2 === t.r && n.setAttribute("fill-rule", "evenodd"),
        t.ln && n.setAttribute("id", t.ln),
        t.cl && n.setAttribute("class", t.cl),
        t.bm && (n.style["mix-blend-mode"] = getBlendMode(t.bm)),
        this.stylesList.push(i),
        this.addToAnimatedContents(t, r),
        r
    }
    ,
    SVGShapeElement.prototype.createGroupElement = function(t) {
        var e = new ShapeGroupData;
        return t.ln && e.gr.setAttribute("id", t.ln),
        t.cl && e.gr.setAttribute("class", t.cl),
        t.bm && (e.gr.style["mix-blend-mode"] = getBlendMode(t.bm)),
        e
    }
    ,
    SVGShapeElement.prototype.createTransformElement = function(t, e) {
        var r = TransformPropertyFactory.getTransformProperty(this, t, this)
          , i = new SVGTransformData(r,r.o,e);
        return this.addToAnimatedContents(t, i),
        i
    }
    ,
    SVGShapeElement.prototype.createShapeElement = function(t, e, r) {
        var i = 4;
        "rc" === t.ty ? i = 5 : "el" === t.ty ? i = 6 : "sr" === t.ty && (i = 7);
        var n = new SVGShapeData(e,r,ShapePropertyFactory.getShapeProp(this, t, i, this));
        return this.shapes.push(n),
        this.addShapeToModifiers(n),
        this.addToAnimatedContents(t, n),
        n
    }
    ,
    SVGShapeElement.prototype.addToAnimatedContents = function(t, e) {
        for (var r = 0, i = this.animatedContents.length; r < i; ) {
            if (this.animatedContents[r].element === e)
                return;
            r += 1
        }
        this.animatedContents.push({
            fn: SVGElementsRenderer.createRenderFunction(t),
            element: e,
            data: t
        })
    }
    ,
    SVGShapeElement.prototype.setElementStyles = function(t) {
        var e, r = t.styles, i = this.stylesList.length;
        for (e = 0; e < i; e += 1)
            this.stylesList[e].closed || r.push(this.stylesList[e])
    }
    ,
    SVGShapeElement.prototype.reloadShapes = function() {
        var t;
        this._isFirstFrame = !0;
        var e = this.itemsData.length;
        for (t = 0; t < e; t += 1)
            this.prevViewData[t] = this.itemsData[t];
        for (this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.layerElement, 0, [], !0),
        this.filterUniqueShapes(),
        e = this.dynamicProperties.length,
        t = 0; t < e; t += 1)
            this.dynamicProperties[t].getValue();
        this.renderModifiers()
    }
    ,
    SVGShapeElement.prototype.searchShapes = function(t, e, r, i, n, s, a) {
        var o, l, h, p, c, f, u = [].concat(s), d = t.length - 1, m = [], g = [];
        for (o = d; o >= 0; o -= 1) {
            if ((f = this.searchProcessedElement(t[o])) ? e[o] = r[f - 1] : t[o]._render = a,
            "fl" === t[o].ty || "st" === t[o].ty || "gf" === t[o].ty || "gs" === t[o].ty || "no" === t[o].ty)
                f ? e[o].style.closed = !1 : e[o] = this.createStyleElement(t[o], n),
                t[o]._render && e[o].style.pElem.parentNode !== i && i.appendChild(e[o].style.pElem),
                m.push(e[o].style);
            else if ("gr" === t[o].ty) {
                if (f)
                    for (h = e[o].it.length,
                    l = 0; l < h; l += 1)
                        e[o].prevViewData[l] = e[o].it[l];
                else
                    e[o] = this.createGroupElement(t[o]);
                this.searchShapes(t[o].it, e[o].it, e[o].prevViewData, e[o].gr, n + 1, u, a),
                t[o]._render && e[o].gr.parentNode !== i && i.appendChild(e[o].gr)
            } else
                "tr" === t[o].ty ? (f || (e[o] = this.createTransformElement(t[o], i)),
                p = e[o].transform,
                u.push(p)) : "sh" === t[o].ty || "rc" === t[o].ty || "el" === t[o].ty || "sr" === t[o].ty ? (f || (e[o] = this.createShapeElement(t[o], u, n)),
                this.setElementStyles(e[o])) : "tm" === t[o].ty || "rd" === t[o].ty || "ms" === t[o].ty || "pb" === t[o].ty || "zz" === t[o].ty || "op" === t[o].ty ? (f ? (c = e[o]).closed = !1 : ((c = ShapeModifiers.getModifier(t[o].ty)).init(this, t[o]),
                e[o] = c,
                this.shapeModifiers.push(c)),
                g.push(c)) : "rp" === t[o].ty && (f ? (c = e[o]).closed = !0 : (c = ShapeModifiers.getModifier(t[o].ty),
                e[o] = c,
                c.init(this, t, o, e),
                this.shapeModifiers.push(c),
                a = !1),
                g.push(c));
            this.addProcessedElement(t[o], o + 1)
        }
        for (d = m.length,
        o = 0; o < d; o += 1)
            m[o].closed = !0;
        for (d = g.length,
        o = 0; o < d; o += 1)
            g[o].closed = !0
    }
    ,
    SVGShapeElement.prototype.renderInnerContent = function() {
        var t;
        this.renderModifiers();
        var e = this.stylesList.length;
        for (t = 0; t < e; t += 1)
            this.stylesList[t].reset();
        for (this.renderShape(),
        t = 0; t < e; t += 1)
            (this.stylesList[t]._mdf || this._isFirstFrame) && (this.stylesList[t].msElem && (this.stylesList[t].msElem.setAttribute("d", this.stylesList[t].d),
            this.stylesList[t].d = "M0 0" + this.stylesList[t].d),
            this.stylesList[t].pElem.setAttribute("d", this.stylesList[t].d || "M0 0"))
    }
    ,
    SVGShapeElement.prototype.renderShape = function() {
        var t, e, r = this.animatedContents.length;
        for (t = 0; t < r; t += 1)
            e = this.animatedContents[t],
            (this._isFirstFrame || e.element._isAnimated) && !0 !== e.data && e.fn(e.data, e.element, this._isFirstFrame)
    }
    ,
    SVGShapeElement.prototype.destroy = function() {
        this.destroyBaseElement(),
        this.shapesData = null,
        this.itemsData = null
    }
    ,
    LetterProps.prototype.update = function(t, e, r, i, n, s) {
        this._mdf.o = !1,
        this._mdf.sw = !1,
        this._mdf.sc = !1,
        this._mdf.fc = !1,
        this._mdf.m = !1,
        this._mdf.p = !1;
        var a = !1;
        return this.o !== t && (this.o = t,
        this._mdf.o = !0,
        a = !0),
        this.sw !== e && (this.sw = e,
        this._mdf.sw = !0,
        a = !0),
        this.sc !== r && (this.sc = r,
        this._mdf.sc = !0,
        a = !0),
        this.fc !== i && (this.fc = i,
        this._mdf.fc = !0,
        a = !0),
        this.m !== n && (this.m = n,
        this._mdf.m = !0,
        a = !0),
        !s.length || this.p[0] === s[0] && this.p[1] === s[1] && this.p[4] === s[4] && this.p[5] === s[5] && this.p[12] === s[12] && this.p[13] === s[13] || (this.p = s,
        this._mdf.p = !0,
        a = !0),
        a
    }
    ,
    TextProperty.prototype.defaultBoxWidth = [0, 0],
    TextProperty.prototype.copyData = function(t, e) {
        for (var r in e)
            Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
        return t
    }
    ,
    TextProperty.prototype.setCurrentData = function(t) {
        t.__complete || this.completeTextData(t),
        this.currentData = t,
        this.currentData.boxWidth = this.currentData.boxWidth || this.defaultBoxWidth,
        this._mdf = !0
    }
    ,
    TextProperty.prototype.searchProperty = function() {
        return this.searchKeyframes()
    }
    ,
    TextProperty.prototype.searchKeyframes = function() {
        return this.kf = this.data.d.k.length > 1,
        this.kf && this.addEffect(this.getKeyframeValue.bind(this)),
        this.kf
    }
    ,
    TextProperty.prototype.addEffect = function(t) {
        this.effectsSequence.push(t),
        this.elem.addDynamicProperty(this)
    }
    ,
    TextProperty.prototype.getValue = function(t) {
        if (this.elem.globalData.frameId !== this.frameId && this.effectsSequence.length || t) {
            this.currentData.t = this.data.d.k[this.keysIndex].s.t;
            var e = this.currentData
              , r = this.keysIndex;
            if (this.lock)
                this.setCurrentData(this.currentData);
            else {
                var i;
                this.lock = !0,
                this._mdf = !1;
                var n = this.effectsSequence.length
                  , s = t || this.data.d.k[this.keysIndex].s;
                for (i = 0; i < n; i += 1)
                    s = r !== this.keysIndex ? this.effectsSequence[i](s, s.t) : this.effectsSequence[i](this.currentData, s.t);
                e !== s && this.setCurrentData(s),
                this.v = this.currentData,
                this.pv = this.v,
                this.lock = !1,
                this.frameId = this.elem.globalData.frameId
            }
        }
    }
    ,
    TextProperty.prototype.getKeyframeValue = function() {
        for (var t = this.data.d.k, e = this.elem.comp.renderedFrame, r = 0, i = t.length; r <= i - 1 && !(r === i - 1 || t[r + 1].t > e); )
            r += 1;
        return this.keysIndex !== r && (this.keysIndex = r),
        this.data.d.k[this.keysIndex].s
    }
    ,
    TextProperty.prototype.buildFinalText = function(t) {
        for (var e, r, i = [], n = 0, s = t.length, a = !1; n < s; )
            e = t.charCodeAt(n),
            FontManager.isCombinedCharacter(e) ? i[i.length - 1] += t.charAt(n) : e >= 55296 && e <= 56319 ? (r = t.charCodeAt(n + 1)) >= 56320 && r <= 57343 ? (a || FontManager.isModifier(e, r) ? (i[i.length - 1] += t.substr(n, 2),
            a = !1) : i.push(t.substr(n, 2)),
            n += 1) : i.push(t.charAt(n)) : e > 56319 ? (r = t.charCodeAt(n + 1),
            FontManager.isZeroWidthJoiner(e, r) ? (a = !0,
            i[i.length - 1] += t.substr(n, 2),
            n += 1) : i.push(t.charAt(n))) : FontManager.isZeroWidthJoiner(e) ? (i[i.length - 1] += t.charAt(n),
            a = !0) : i.push(t.charAt(n)),
            n += 1;
        return i
    }
    ,
    TextProperty.prototype.completeTextData = function(t) {
        t.__complete = !0;
        var e, r, i, n, s, a, o, l = this.elem.globalData.fontManager, h = this.data, p = [], c = 0, f = h.m.g, u = 0, d = 0, m = 0, g = [], y = 0, v = 0, b = l.getFontByName(t.f), x = 0, S = getFontProperties(b);
        t.fWeight = S.weight,
        t.fStyle = S.style,
        t.finalSize = t.s,
        t.finalText = this.buildFinalText(t.t),
        r = t.finalText.length,
        t.finalLineHeight = t.lh;
        var P, E = t.tr / 1e3 * t.finalSize;
        if (t.sz)
            for (var C, T, w = !0, A = t.sz[0], k = t.sz[1]; w; ) {
                C = 0,
                y = 0,
                r = (T = this.buildFinalText(t.t)).length,
                E = t.tr / 1e3 * t.finalSize;
                var _ = -1;
                for (e = 0; e < r; e += 1)
                    P = T[e].charCodeAt(0),
                    i = !1,
                    " " === T[e] ? _ = e : 13 !== P && 3 !== P || (y = 0,
                    i = !0,
                    C += t.finalLineHeight || 1.2 * t.finalSize),
                    l.chars ? (o = l.getCharData(T[e], b.fStyle, b.fFamily),
                    x = i ? 0 : o.w * t.finalSize / 100) : x = l.measureText(T[e], t.f, t.finalSize),
                    y + x > A && " " !== T[e] ? (-1 === _ ? r += 1 : e = _,
                    C += t.finalLineHeight || 1.2 * t.finalSize,
                    T.splice(e, _ === e ? 1 : 0, "\r"),
                    _ = -1,
                    y = 0) : (y += x,
                    y += E);
                C += b.ascent * t.finalSize / 100,
                this.canResize && t.finalSize > this.minimumFontSize && k < C ? (t.finalSize -= 1,
                t.finalLineHeight = t.finalSize * t.lh / t.s) : (t.finalText = T,
                r = t.finalText.length,
                w = !1)
            }
        y = -E,
        x = 0;
        var D, M = 0;
        for (e = 0; e < r; e += 1)
            if (i = !1,
            13 === (P = (D = t.finalText[e]).charCodeAt(0)) || 3 === P ? (M = 0,
            g.push(y),
            v = y > v ? y : v,
            y = -2 * E,
            n = "",
            i = !0,
            m += 1) : n = D,
            l.chars ? (o = l.getCharData(D, b.fStyle, l.getFontByName(t.f).fFamily),
            x = i ? 0 : o.w * t.finalSize / 100) : x = l.measureText(n, t.f, t.finalSize),
            " " === D ? M += x + E : (y += x + E + M,
            M = 0),
            p.push({
                l: x,
                an: x,
                add: u,
                n: i,
                anIndexes: [],
                val: n,
                line: m,
                animatorJustifyOffset: 0
            }),
            2 == f) {
                if (u += x,
                "" === n || " " === n || e === r - 1) {
                    for ("" !== n && " " !== n || (u -= x); d <= e; )
                        p[d].an = u,
                        p[d].ind = c,
                        p[d].extra = x,
                        d += 1;
                    c += 1,
                    u = 0
                }
            } else if (3 == f) {
                if (u += x,
                "" === n || e === r - 1) {
                    for ("" === n && (u -= x); d <= e; )
                        p[d].an = u,
                        p[d].ind = c,
                        p[d].extra = x,
                        d += 1;
                    u = 0,
                    c += 1
                }
            } else
                p[c].ind = c,
                p[c].extra = 0,
                c += 1;
        if (t.l = p,
        v = y > v ? y : v,
        g.push(y),
        t.sz)
            t.boxWidth = t.sz[0],
            t.justifyOffset = 0;
        else
            switch (t.boxWidth = v,
            t.j) {
            case 1:
                t.justifyOffset = -t.boxWidth;
                break;
            case 2:
                t.justifyOffset = -t.boxWidth / 2;
                break;
            default:
                t.justifyOffset = 0
            }
        t.lineWidths = g;
        var F, I, V, R, B = h.a;
        a = B.length;
        var L = [];
        for (s = 0; s < a; s += 1) {
            for ((F = B[s]).a.sc && (t.strokeColorAnim = !0),
            F.a.sw && (t.strokeWidthAnim = !0),
            (F.a.fc || F.a.fh || F.a.fs || F.a.fb) && (t.fillColorAnim = !0),
            R = 0,
            V = F.s.b,
            e = 0; e < r; e += 1)
                (I = p[e]).anIndexes[s] = R,
                (1 == V && "" !== I.val || 2 == V && "" !== I.val && " " !== I.val || 3 == V && (I.n || " " == I.val || e == r - 1) || 4 == V && (I.n || e == r - 1)) && (1 === F.s.rn && L.push(R),
                R += 1);
            h.a[s].s.totalChars = R;
            var N, O = -1;
            if (1 === F.s.rn)
                for (e = 0; e < r; e += 1)
                    O != (I = p[e]).anIndexes[s] && (O = I.anIndexes[s],
                    N = L.splice(Math.floor(Math.random() * L.length), 1)[0]),
                    I.anIndexes[s] = N
        }
        t.yOffset = t.finalLineHeight || 1.2 * t.finalSize,
        t.ls = t.ls || 0,
        t.ascent = b.ascent * t.finalSize / 100
    }
    ,
    TextProperty.prototype.updateDocumentData = function(t, e) {
        e = void 0 === e ? this.keysIndex : e;
        var r = this.copyData({}, this.data.d.k[e].s);
        r = this.copyData(r, t),
        this.data.d.k[e].s = r,
        this.recalculate(e),
        this.elem.addDynamicProperty(this)
    }
    ,
    TextProperty.prototype.recalculate = function(t) {
        var e = this.data.d.k[t].s;
        e.__complete = !1,
        this.keysIndex = 0,
        this._isFirstFrame = !0,
        this.getValue(e)
    }
    ,
    TextProperty.prototype.canResizeFont = function(t) {
        this.canResize = t,
        this.recalculate(this.keysIndex),
        this.elem.addDynamicProperty(this)
    }
    ,
    TextProperty.prototype.setMinimumFontSize = function(t) {
        this.minimumFontSize = Math.floor(t) || 1,
        this.recalculate(this.keysIndex),
        this.elem.addDynamicProperty(this)
    }
    ;
    var TextSelectorProp = function() {
        function t(t, e) {
            this._currentTextLength = -1,
            this.k = !1,
            this.data = e,
            this.elem = t,
            this.comp = t.comp,
            this.finalS = 0,
            this.finalE = 0,
            this.initDynamicPropertyContainer(t),
            this.s = PropertyFactory.getProp(t, e.s || {
                k: 0
            }, 0, 0, this),
            this.e = "e"in e ? PropertyFactory.getProp(t, e.e, 0, 0, this) : {
                v: 100
            },
            this.o = PropertyFactory.getProp(t, e.o || {
                k: 0
            }, 0, 0, this),
            this.xe = PropertyFactory.getProp(t, e.xe || {
                k: 0
            }, 0, 0, this),
            this.ne = PropertyFactory.getProp(t, e.ne || {
                k: 0
            }, 0, 0, this),
            this.sm = PropertyFactory.getProp(t, e.sm || {
                k: 100
            }, 0, 0, this),
            this.a = PropertyFactory.getProp(t, e.a, 0, .01, this),
            this.dynamicProperties.length || this.getValue()
        }
        var e = Math.max
          , r = Math.min
          , i = Math.floor;
        return t.prototype = {
            getMult: function(t) {
                this._currentTextLength !== this.elem.textProperty.currentData.l.length && this.getValue();
                var n = 0
                  , s = 0
                  , a = 1
                  , o = 1;
                this.ne.v > 0 ? n = this.ne.v / 100 : s = -this.ne.v / 100,
                this.xe.v > 0 ? a = 1 - this.xe.v / 100 : o = 1 + this.xe.v / 100;
                var l = BezierFactory.getBezierEasing(n, s, a, o).get
                  , h = 0
                  , p = this.finalS
                  , c = this.finalE
                  , f = this.data.sh;
                if (2 === f)
                    h = l(h = c === p ? t >= c ? 1 : 0 : e(0, r(.5 / (c - p) + (t - p) / (c - p), 1)));
                else if (3 === f)
                    h = l(h = c === p ? t >= c ? 0 : 1 : 1 - e(0, r(.5 / (c - p) + (t - p) / (c - p), 1)));
                else if (4 === f)
                    c === p ? h = 0 : (h = e(0, r(.5 / (c - p) + (t - p) / (c - p), 1))) < .5 ? h *= 2 : h = 1 - 2 * (h - .5),
                    h = l(h);
                else if (5 === f) {
                    if (c === p)
                        h = 0;
                    else {
                        var u = c - p
                          , d = -u / 2 + (t = r(e(0, t + .5 - p), c - p))
                          , m = u / 2;
                        h = Math.sqrt(1 - d * d / (m * m))
                    }
                    h = l(h)
                } else
                    6 === f ? (c === p ? h = 0 : (t = r(e(0, t + .5 - p), c - p),
                    h = (1 + Math.cos(Math.PI + 2 * Math.PI * t / (c - p))) / 2),
                    h = l(h)) : (t >= i(p) && (h = e(0, r(t - p < 0 ? r(c, 1) - (p - t) : c - t, 1))),
                    h = l(h));
                if (100 !== this.sm.v) {
                    var g = .01 * this.sm.v;
                    0 === g && (g = 1e-8);
                    var y = .5 - .5 * g;
                    h < y ? h = 0 : (h = (h - y) / g) > 1 && (h = 1)
                }
                return h * this.a.v
            },
            getValue: function(t) {
                this.iterateDynamicProperties(),
                this._mdf = t || this._mdf,
                this._currentTextLength = this.elem.textProperty.currentData.l.length || 0,
                t && 2 === this.data.r && (this.e.v = this._currentTextLength);
                var e = 2 === this.data.r ? 1 : 100 / this.data.totalChars
                  , r = this.o.v / e
                  , i = this.s.v / e + r
                  , n = this.e.v / e + r;
                if (i > n) {
                    var s = i;
                    i = n,
                    n = s
                }
                this.finalS = i,
                this.finalE = n
            }
        },
        extendPrototype([DynamicPropertyContainer], t),
        {
            getTextSelectorProp: function(e, r, i) {
                return new t(e,r,i)
            }
        }
    }();
    TextAnimatorProperty.prototype.searchProperties = function() {
        var t, e, r = this._textData.a.length, i = PropertyFactory.getProp;
        for (t = 0; t < r; t += 1)
            e = this._textData.a[t],
            this._animatorsData[t] = new TextAnimatorDataProperty(this._elem,e,this);
        this._textData.p && "m"in this._textData.p ? (this._pathData = {
            a: i(this._elem, this._textData.p.a, 0, 0, this),
            f: i(this._elem, this._textData.p.f, 0, 0, this),
            l: i(this._elem, this._textData.p.l, 0, 0, this),
            r: i(this._elem, this._textData.p.r, 0, 0, this),
            p: i(this._elem, this._textData.p.p, 0, 0, this),
            m: this._elem.maskManager.getMaskProperty(this._textData.p.m)
        },
        this._hasMaskedPath = !0) : this._hasMaskedPath = !1,
        this._moreOptions.alignment = i(this._elem, this._textData.m.a, 1, 0, this)
    }
    ,
    TextAnimatorProperty.prototype.getMeasures = function(t, e) {
        if (this.lettersChangedFlag = e,
        this._mdf || this._isFirstFrame || e || this._hasMaskedPath && this._pathData.m._mdf) {
            this._isFirstFrame = !1;
            var r, i, n, s, a, o, l, h, p, c, f, u, d, m, g, y, v, b, x, S = this._moreOptions.alignment.v, P = this._animatorsData, E = this._textData, C = this.mHelper, T = this._renderType, w = this.renderedLetters.length, A = t.l;
            if (this._hasMaskedPath) {
                if (x = this._pathData.m,
                !this._pathData.n || this._pathData._mdf) {
                    var k, _ = x.v;
                    for (this._pathData.r.v && (_ = _.reverse()),
                    a = {
                        tLength: 0,
                        segments: []
                    },
                    s = _._length - 1,
                    y = 0,
                    n = 0; n < s; n += 1)
                        k = bez.buildBezierData(_.v[n], _.v[n + 1], [_.o[n][0] - _.v[n][0], _.o[n][1] - _.v[n][1]], [_.i[n + 1][0] - _.v[n + 1][0], _.i[n + 1][1] - _.v[n + 1][1]]),
                        a.tLength += k.segmentLength,
                        a.segments.push(k),
                        y += k.segmentLength;
                    n = s,
                    x.v.c && (k = bez.buildBezierData(_.v[n], _.v[0], [_.o[n][0] - _.v[n][0], _.o[n][1] - _.v[n][1]], [_.i[0][0] - _.v[0][0], _.i[0][1] - _.v[0][1]]),
                    a.tLength += k.segmentLength,
                    a.segments.push(k),
                    y += k.segmentLength),
                    this._pathData.pi = a
                }
                if (a = this._pathData.pi,
                o = this._pathData.f.v,
                f = 0,
                c = 1,
                h = 0,
                p = !0,
                m = a.segments,
                o < 0 && x.v.c)
                    for (a.tLength < Math.abs(o) && (o = -Math.abs(o) % a.tLength),
                    c = (d = m[f = m.length - 1].points).length - 1; o < 0; )
                        o += d[c].partialLength,
                        (c -= 1) < 0 && (c = (d = m[f -= 1].points).length - 1);
                u = (d = m[f].points)[c - 1],
                g = (l = d[c]).partialLength
            }
            s = A.length,
            r = 0,
            i = 0;
            var D, M, F, I, V, R = 1.2 * t.finalSize * .714, B = !0;
            F = P.length;
            var L, N, O, z, G, H, j, q, W, $, X, Y, U = -1, Z = o, K = f, J = c, Q = -1, tt = "", et = this.defaultPropsArray;
            if (2 === t.j || 1 === t.j) {
                var rt = 0
                  , it = 0
                  , nt = 2 === t.j ? -.5 : -1
                  , st = 0
                  , at = !0;
                for (n = 0; n < s; n += 1)
                    if (A[n].n) {
                        for (rt && (rt += it); st < n; )
                            A[st].animatorJustifyOffset = rt,
                            st += 1;
                        rt = 0,
                        at = !0
                    } else {
                        for (M = 0; M < F; M += 1)
                            (D = P[M].a).t.propType && (at && 2 === t.j && (it += D.t.v * nt),
                            (V = P[M].s.getMult(A[n].anIndexes[M], E.a[M].s.totalChars)).length ? rt += D.t.v * V[0] * nt : rt += D.t.v * V * nt);
                        at = !1
                    }
                for (rt && (rt += it); st < n; )
                    A[st].animatorJustifyOffset = rt,
                    st += 1
            }
            for (n = 0; n < s; n += 1) {
                if (C.reset(),
                z = 1,
                A[n].n)
                    r = 0,
                    i += t.yOffset,
                    i += B ? 1 : 0,
                    o = Z,
                    B = !1,
                    this._hasMaskedPath && (c = J,
                    u = (d = m[f = K].points)[c - 1],
                    g = (l = d[c]).partialLength,
                    h = 0),
                    tt = "",
                    X = "",
                    W = "",
                    Y = "",
                    et = this.defaultPropsArray;
                else {
                    if (this._hasMaskedPath) {
                        if (Q !== A[n].line) {
                            switch (t.j) {
                            case 1:
                                o += y - t.lineWidths[A[n].line];
                                break;
                            case 2:
                                o += (y - t.lineWidths[A[n].line]) / 2
                            }
                            Q = A[n].line
                        }
                        U !== A[n].ind && (A[U] && (o += A[U].extra),
                        o += A[n].an / 2,
                        U = A[n].ind),
                        o += S[0] * A[n].an * .005;
                        var ot = 0;
                        for (M = 0; M < F; M += 1)
                            (D = P[M].a).p.propType && ((V = P[M].s.getMult(A[n].anIndexes[M], E.a[M].s.totalChars)).length ? ot += D.p.v[0] * V[0] : ot += D.p.v[0] * V),
                            D.a.propType && ((V = P[M].s.getMult(A[n].anIndexes[M], E.a[M].s.totalChars)).length ? ot += D.a.v[0] * V[0] : ot += D.a.v[0] * V);
                        for (p = !0,
                        this._pathData.a.v && (o = .5 * A[0].an + (y - this._pathData.f.v - .5 * A[0].an - .5 * A[A.length - 1].an) * U / (s - 1),
                        o += this._pathData.f.v); p; )
                            h + g >= o + ot || !d ? (v = (o + ot - h) / l.partialLength,
                            N = u.point[0] + (l.point[0] - u.point[0]) * v,
                            O = u.point[1] + (l.point[1] - u.point[1]) * v,
                            C.translate(-S[0] * A[n].an * .005, -S[1] * R * .01),
                            p = !1) : d && (h += l.partialLength,
                            (c += 1) >= d.length && (c = 0,
                            m[f += 1] ? d = m[f].points : x.v.c ? (c = 0,
                            d = m[f = 0].points) : (h -= l.partialLength,
                            d = null)),
                            d && (u = l,
                            g = (l = d[c]).partialLength));
                        L = A[n].an / 2 - A[n].add,
                        C.translate(-L, 0, 0)
                    } else
                        L = A[n].an / 2 - A[n].add,
                        C.translate(-L, 0, 0),
                        C.translate(-S[0] * A[n].an * .005, -S[1] * R * .01, 0);
                    for (M = 0; M < F; M += 1)
                        (D = P[M].a).t.propType && (V = P[M].s.getMult(A[n].anIndexes[M], E.a[M].s.totalChars),
                        0 === r && 0 === t.j || (this._hasMaskedPath ? V.length ? o += D.t.v * V[0] : o += D.t.v * V : V.length ? r += D.t.v * V[0] : r += D.t.v * V));
                    for (t.strokeWidthAnim && (H = t.sw || 0),
                    t.strokeColorAnim && (G = t.sc ? [t.sc[0], t.sc[1], t.sc[2]] : [0, 0, 0]),
                    t.fillColorAnim && t.fc && (j = [t.fc[0], t.fc[1], t.fc[2]]),
                    M = 0; M < F; M += 1)
                        (D = P[M].a).a.propType && ((V = P[M].s.getMult(A[n].anIndexes[M], E.a[M].s.totalChars)).length ? C.translate(-D.a.v[0] * V[0], -D.a.v[1] * V[1], D.a.v[2] * V[2]) : C.translate(-D.a.v[0] * V, -D.a.v[1] * V, D.a.v[2] * V));
                    for (M = 0; M < F; M += 1)
                        (D = P[M].a).s.propType && ((V = P[M].s.getMult(A[n].anIndexes[M], E.a[M].s.totalChars)).length ? C.scale(1 + (D.s.v[0] - 1) * V[0], 1 + (D.s.v[1] - 1) * V[1], 1) : C.scale(1 + (D.s.v[0] - 1) * V, 1 + (D.s.v[1] - 1) * V, 1));
                    for (M = 0; M < F; M += 1) {
                        if (D = P[M].a,
                        V = P[M].s.getMult(A[n].anIndexes[M], E.a[M].s.totalChars),
                        D.sk.propType && (V.length ? C.skewFromAxis(-D.sk.v * V[0], D.sa.v * V[1]) : C.skewFromAxis(-D.sk.v * V, D.sa.v * V)),
                        D.r.propType && (V.length ? C.rotateZ(-D.r.v * V[2]) : C.rotateZ(-D.r.v * V)),
                        D.ry.propType && (V.length ? C.rotateY(D.ry.v * V[1]) : C.rotateY(D.ry.v * V)),
                        D.rx.propType && (V.length ? C.rotateX(D.rx.v * V[0]) : C.rotateX(D.rx.v * V)),
                        D.o.propType && (V.length ? z += (D.o.v * V[0] - z) * V[0] : z += (D.o.v * V - z) * V),
                        t.strokeWidthAnim && D.sw.propType && (V.length ? H += D.sw.v * V[0] : H += D.sw.v * V),
                        t.strokeColorAnim && D.sc.propType)
                            for (q = 0; q < 3; q += 1)
                                V.length ? G[q] += (D.sc.v[q] - G[q]) * V[0] : G[q] += (D.sc.v[q] - G[q]) * V;
                        if (t.fillColorAnim && t.fc) {
                            if (D.fc.propType)
                                for (q = 0; q < 3; q += 1)
                                    V.length ? j[q] += (D.fc.v[q] - j[q]) * V[0] : j[q] += (D.fc.v[q] - j[q]) * V;
                            D.fh.propType && (j = V.length ? addHueToRGB(j, D.fh.v * V[0]) : addHueToRGB(j, D.fh.v * V)),
                            D.fs.propType && (j = V.length ? addSaturationToRGB(j, D.fs.v * V[0]) : addSaturationToRGB(j, D.fs.v * V)),
                            D.fb.propType && (j = V.length ? addBrightnessToRGB(j, D.fb.v * V[0]) : addBrightnessToRGB(j, D.fb.v * V))
                        }
                    }
                    for (M = 0; M < F; M += 1)
                        (D = P[M].a).p.propType && (V = P[M].s.getMult(A[n].anIndexes[M], E.a[M].s.totalChars),
                        this._hasMaskedPath ? V.length ? C.translate(0, D.p.v[1] * V[0], -D.p.v[2] * V[1]) : C.translate(0, D.p.v[1] * V, -D.p.v[2] * V) : V.length ? C.translate(D.p.v[0] * V[0], D.p.v[1] * V[1], -D.p.v[2] * V[2]) : C.translate(D.p.v[0] * V, D.p.v[1] * V, -D.p.v[2] * V));
                    if (t.strokeWidthAnim && (W = H < 0 ? 0 : H),
                    t.strokeColorAnim && ($ = "rgb(" + Math.round(255 * G[0]) + "," + Math.round(255 * G[1]) + "," + Math.round(255 * G[2]) + ")"),
                    t.fillColorAnim && t.fc && (X = "rgb(" + Math.round(255 * j[0]) + "," + Math.round(255 * j[1]) + "," + Math.round(255 * j[2]) + ")"),
                    this._hasMaskedPath) {
                        if (C.translate(0, -t.ls),
                        C.translate(0, S[1] * R * .01 + i, 0),
                        this._pathData.p.v) {
                            b = (l.point[1] - u.point[1]) / (l.point[0] - u.point[0]);
                            var lt = 180 * Math.atan(b) / Math.PI;
                            l.point[0] < u.point[0] && (lt += 180),
                            C.rotate(-lt * Math.PI / 180)
                        }
                        C.translate(N, O, 0),
                        o -= S[0] * A[n].an * .005,
                        A[n + 1] && U !== A[n + 1].ind && (o += A[n].an / 2,
                        o += .001 * t.tr * t.finalSize)
                    } else {
                        switch (C.translate(r, i, 0),
                        t.ps && C.translate(t.ps[0], t.ps[1] + t.ascent, 0),
                        t.j) {
                        case 1:
                            C.translate(A[n].animatorJustifyOffset + t.justifyOffset + (t.boxWidth - t.lineWidths[A[n].line]), 0, 0);
                            break;
                        case 2:
                            C.translate(A[n].animatorJustifyOffset + t.justifyOffset + (t.boxWidth - t.lineWidths[A[n].line]) / 2, 0, 0)
                        }
                        C.translate(0, -t.ls),
                        C.translate(L, 0, 0),
                        C.translate(S[0] * A[n].an * .005, S[1] * R * .01, 0),
                        r += A[n].l + .001 * t.tr * t.finalSize
                    }
                    "html" === T ? tt = C.toCSS() : "svg" === T ? tt = C.to2dCSS() : et = [C.props[0], C.props[1], C.props[2], C.props[3], C.props[4], C.props[5], C.props[6], C.props[7], C.props[8], C.props[9], C.props[10], C.props[11], C.props[12], C.props[13], C.props[14], C.props[15]],
                    Y = z
                }
                w <= n ? (I = new LetterProps(Y,W,$,X,tt,et),
                this.renderedLetters.push(I),
                w += 1,
                this.lettersChangedFlag = !0) : (I = this.renderedLetters[n],
                this.lettersChangedFlag = I.update(Y, W, $, X, tt, et) || this.lettersChangedFlag)
            }
        }
    }
    ,
    TextAnimatorProperty.prototype.getValue = function() {
        this._elem.globalData.frameId !== this._frameId && (this._frameId = this._elem.globalData.frameId,
        this.iterateDynamicProperties())
    }
    ,
    TextAnimatorProperty.prototype.mHelper = new Matrix,
    TextAnimatorProperty.prototype.defaultPropsArray = [],
    extendPrototype([DynamicPropertyContainer], TextAnimatorProperty),
    ITextElement.prototype.initElement = function(t, e, r) {
        this.lettersChangedFlag = !0,
        this.initFrame(),
        this.initBaseData(t, e, r),
        this.textProperty = new TextProperty(this,t.t,this.dynamicProperties),
        this.textAnimator = new TextAnimatorProperty(t.t,this.renderType,this),
        this.initTransform(t, e, r),
        this.initHierarchy(),
        this.initRenderable(),
        this.initRendererElement(),
        this.createContainerElements(),
        this.createRenderableComponents(),
        this.createContent(),
        this.hide(),
        this.textAnimator.searchProperties(this.dynamicProperties)
    }
    ,
    ITextElement.prototype.prepareFrame = function(t) {
        this._mdf = !1,
        this.prepareRenderableFrame(t),
        this.prepareProperties(t, this.isInRange),
        (this.textProperty._mdf || this.textProperty._isFirstFrame) && (this.buildNewText(),
        this.textProperty._isFirstFrame = !1,
        this.textProperty._mdf = !1)
    }
    ,
    ITextElement.prototype.createPathShape = function(t, e) {
        var r, i, n = e.length, s = "";
        for (r = 0; r < n; r += 1)
            "sh" === e[r].ty && (i = e[r].ks.k,
            s += buildShapeString(i, i.i.length, !0, t));
        return s
    }
    ,
    ITextElement.prototype.updateDocumentData = function(t, e) {
        this.textProperty.updateDocumentData(t, e)
    }
    ,
    ITextElement.prototype.canResizeFont = function(t) {
        this.textProperty.canResizeFont(t)
    }
    ,
    ITextElement.prototype.setMinimumFontSize = function(t) {
        this.textProperty.setMinimumFontSize(t)
    }
    ,
    ITextElement.prototype.applyTextPropertiesToMatrix = function(t, e, r, i, n) {
        switch (t.ps && e.translate(t.ps[0], t.ps[1] + t.ascent, 0),
        e.translate(0, -t.ls, 0),
        t.j) {
        case 1:
            e.translate(t.justifyOffset + (t.boxWidth - t.lineWidths[r]), 0, 0);
            break;
        case 2:
            e.translate(t.justifyOffset + (t.boxWidth - t.lineWidths[r]) / 2, 0, 0)
        }
        e.translate(i, n, 0)
    }
    ,
    ITextElement.prototype.buildColor = function(t) {
        return "rgb(" + Math.round(255 * t[0]) + "," + Math.round(255 * t[1]) + "," + Math.round(255 * t[2]) + ")"
    }
    ,
    ITextElement.prototype.emptyProp = new LetterProps,
    ITextElement.prototype.destroy = function() {}
    ;
    var emptyShapeData = {
        shapes: []
    };
    extendPrototype([BaseElement, TransformElement, SVGBaseElement, HierarchyElement, FrameElement, RenderableDOMElement, ITextElement], SVGTextLottieElement),
    SVGTextLottieElement.prototype.createContent = function() {
        this.data.singleShape && !this.globalData.fontManager.chars && (this.textContainer = createNS("text"))
    }
    ,
    SVGTextLottieElement.prototype.buildTextContents = function(t) {
        for (var e = 0, r = t.length, i = [], n = ""; e < r; )
            t[e] === String.fromCharCode(13) || t[e] === String.fromCharCode(3) ? (i.push(n),
            n = "") : n += t[e],
            e += 1;
        return i.push(n),
        i
    }
    ,
    SVGTextLottieElement.prototype.buildShapeData = function(t, e) {
        if (t.shapes && t.shapes.length) {
            var r = t.shapes[0];
            if (r.it) {
                var i = r.it[r.it.length - 1];
                i.s && (i.s.k[0] = e,
                i.s.k[1] = e)
            }
        }
        return t
    }
    ,
    SVGTextLottieElement.prototype.buildNewText = function() {
        var t, e;
        this.addDynamicProperty(this);
        var r = this.textProperty.currentData;
        this.renderedLetters = createSizedArray(r ? r.l.length : 0),
        r.fc ? this.layerElement.setAttribute("fill", this.buildColor(r.fc)) : this.layerElement.setAttribute("fill", "rgba(0,0,0,0)"),
        r.sc && (this.layerElement.setAttribute("stroke", this.buildColor(r.sc)),
        this.layerElement.setAttribute("stroke-width", r.sw)),
        this.layerElement.setAttribute("font-size", r.finalSize);
        var i = this.globalData.fontManager.getFontByName(r.f);
        if (i.fClass)
            this.layerElement.setAttribute("class", i.fClass);
        else {
            this.layerElement.setAttribute("font-family", i.fFamily);
            var n = r.fWeight
              , s = r.fStyle;
            this.layerElement.setAttribute("font-style", s),
            this.layerElement.setAttribute("font-weight", n)
        }
        this.layerElement.setAttribute("aria-label", r.t);
        var a, o = r.l || [], l = !!this.globalData.fontManager.chars;
        e = o.length;
        var h = this.mHelper
          , p = this.data.singleShape
          , c = 0
          , f = 0
          , u = !0
          , d = .001 * r.tr * r.finalSize;
        if (!p || l || r.sz) {
            var m, g = this.textSpans.length;
            for (t = 0; t < e; t += 1) {
                if (this.textSpans[t] || (this.textSpans[t] = {
                    span: null,
                    childSpan: null,
                    glyph: null
                }),
                !l || !p || 0 === t) {
                    if (a = g > t ? this.textSpans[t].span : createNS(l ? "g" : "text"),
                    g <= t) {
                        if (a.setAttribute("stroke-linecap", "butt"),
                        a.setAttribute("stroke-linejoin", "round"),
                        a.setAttribute("stroke-miterlimit", "4"),
                        this.textSpans[t].span = a,
                        l) {
                            var y = createNS("g");
                            a.appendChild(y),
                            this.textSpans[t].childSpan = y
                        }
                        this.textSpans[t].span = a,
                        this.layerElement.appendChild(a)
                    }
                    a.style.display = "inherit"
                }
                if (h.reset(),
                p && (o[t].n && (c = -d,
                f += r.yOffset,
                f += u ? 1 : 0,
                u = !1),
                this.applyTextPropertiesToMatrix(r, h, o[t].line, c, f),
                c += o[t].l || 0,
                c += d),
                l) {
                    var v;
                    if (1 === (m = this.globalData.fontManager.getCharData(r.finalText[t], i.fStyle, this.globalData.fontManager.getFontByName(r.f).fFamily)).t)
                        v = new SVGCompElement(m.data,this.globalData,this);
                    else {
                        var b = emptyShapeData;
                        m.data && m.data.shapes && (b = this.buildShapeData(m.data, r.finalSize)),
                        v = new SVGShapeElement(b,this.globalData,this)
                    }
                    if (this.textSpans[t].glyph) {
                        var x = this.textSpans[t].glyph;
                        this.textSpans[t].childSpan.removeChild(x.layerElement),
                        x.destroy()
                    }
                    this.textSpans[t].glyph = v,
                    v._debug = !0,
                    v.prepareFrame(0),
                    v.renderFrame(),
                    this.textSpans[t].childSpan.appendChild(v.layerElement),
                    1 === m.t && this.textSpans[t].childSpan.setAttribute("transform", "scale(" + r.finalSize / 100 + "," + r.finalSize / 100 + ")")
                } else
                    p && a.setAttribute("transform", "translate(" + h.props[12] + "," + h.props[13] + ")"),
                    a.textContent = o[t].val,
                    a.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve")
            }
            p && a && a.setAttribute("d", "")
        } else {
            var S = this.textContainer
              , P = "start";
            switch (r.j) {
            case 1:
                P = "end";
                break;
            case 2:
                P = "middle";
                break;
            default:
                P = "start"
            }
            S.setAttribute("text-anchor", P),
            S.setAttribute("letter-spacing", d);
            var E = this.buildTextContents(r.finalText);
            for (e = E.length,
            f = r.ps ? r.ps[1] + r.ascent : 0,
            t = 0; t < e; t += 1)
                (a = this.textSpans[t].span || createNS("tspan")).textContent = E[t],
                a.setAttribute("x", 0),
                a.setAttribute("y", f),
                a.style.display = "inherit",
                S.appendChild(a),
                this.textSpans[t] || (this.textSpans[t] = {
                    span: null,
                    glyph: null
                }),
                this.textSpans[t].span = a,
                f += r.finalLineHeight;
            this.layerElement.appendChild(S)
        }
        for (; t < this.textSpans.length; )
            this.textSpans[t].span.style.display = "none",
            t += 1;
        this._sizeChanged = !0
    }
    ,
    SVGTextLottieElement.prototype.sourceRectAtTime = function() {
        if (this.prepareFrame(this.comp.renderedFrame - this.data.st),
        this.renderInnerContent(),
        this._sizeChanged) {
            this._sizeChanged = !1;
            var t = this.layerElement.getBBox();
            this.bbox = {
                top: t.y,
                left: t.x,
                width: t.width,
                height: t.height
            }
        }
        return this.bbox
    }
    ,
    SVGTextLottieElement.prototype.getValue = function() {
        var t, e, r = this.textSpans.length;
        for (this.renderedFrame = this.comp.renderedFrame,
        t = 0; t < r; t += 1)
            (e = this.textSpans[t].glyph) && (e.prepareFrame(this.comp.renderedFrame - this.data.st),
            e._mdf && (this._mdf = !0))
    }
    ,
    SVGTextLottieElement.prototype.renderInnerContent = function() {
        if ((!this.data.singleShape || this._mdf) && (this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag),
        this.lettersChangedFlag || this.textAnimator.lettersChangedFlag)) {
            var t, e;
            this._sizeChanged = !0;
            var r, i, n, s = this.textAnimator.renderedLetters, a = this.textProperty.currentData.l;
            for (e = a.length,
            t = 0; t < e; t += 1)
                a[t].n || (r = s[t],
                i = this.textSpans[t].span,
                (n = this.textSpans[t].glyph) && n.renderFrame(),
                r._mdf.m && i.setAttribute("transform", r.m),
                r._mdf.o && i.setAttribute("opacity", r.o),
                r._mdf.sw && i.setAttribute("stroke-width", r.sw),
                r._mdf.sc && i.setAttribute("stroke", r.sc),
                r._mdf.fc && i.setAttribute("fill", r.fc))
        }
    }
    ,
    extendPrototype([IImageElement], ISolidElement),
    ISolidElement.prototype.createContent = function() {
        var t = createNS("rect");
        t.setAttribute("width", this.data.sw),
        t.setAttribute("height", this.data.sh),
        t.setAttribute("fill", this.data.sc),
        this.layerElement.appendChild(t)
    }
    ,
    NullElement.prototype.prepareFrame = function(t) {
        this.prepareProperties(t, !0)
    }
    ,
    NullElement.prototype.renderFrame = function() {}
    ,
    NullElement.prototype.getBaseElement = function() {
        return null
    }
    ,
    NullElement.prototype.destroy = function() {}
    ,
    NullElement.prototype.sourceRectAtTime = function() {}
    ,
    NullElement.prototype.hide = function() {}
    ,
    extendPrototype([BaseElement, TransformElement, HierarchyElement, FrameElement], NullElement),
    extendPrototype([BaseRenderer], SVGRendererBase),
    SVGRendererBase.prototype.createNull = function(t) {
        return new NullElement(t,this.globalData,this)
    }
    ,
    SVGRendererBase.prototype.createShape = function(t) {
        return new SVGShapeElement(t,this.globalData,this)
    }
    ,
    SVGRendererBase.prototype.createText = function(t) {
        return new SVGTextLottieElement(t,this.globalData,this)
    }
    ,
    SVGRendererBase.prototype.createImage = function(t) {
        return new IImageElement(t,this.globalData,this)
    }
    ,
    SVGRendererBase.prototype.createSolid = function(t) {
        return new ISolidElement(t,this.globalData,this)
    }
    ,
    SVGRendererBase.prototype.configAnimation = function(t) {
        this.svgElement.setAttribute("xmlns", "http://www.w3.org/2000/svg"),
        this.svgElement.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink"),
        this.renderConfig.viewBoxSize ? this.svgElement.setAttribute("viewBox", this.renderConfig.viewBoxSize) : this.svgElement.setAttribute("viewBox", "0 0 " + t.w + " " + t.h),
        this.renderConfig.viewBoxOnly || (this.svgElement.setAttribute("width", t.w),
        this.svgElement.setAttribute("height", t.h),
        this.svgElement.style.width = "100%",
        this.svgElement.style.height = "100%",
        this.svgElement.style.transform = "translate3d(0,0,0)",
        this.svgElement.style.contentVisibility = this.renderConfig.contentVisibility),
        this.renderConfig.width && this.svgElement.setAttribute("width", this.renderConfig.width),
        this.renderConfig.height && this.svgElement.setAttribute("height", this.renderConfig.height),
        this.renderConfig.className && this.svgElement.setAttribute("class", this.renderConfig.className),
        this.renderConfig.id && this.svgElement.setAttribute("id", this.renderConfig.id),
        void 0 !== this.renderConfig.focusable && this.svgElement.setAttribute("focusable", this.renderConfig.focusable),
        this.svgElement.setAttribute("preserveAspectRatio", this.renderConfig.preserveAspectRatio),
        this.animationItem.wrapper.appendChild(this.svgElement);
        var e = this.globalData.defs;
        this.setupGlobalData(t, e),
        this.globalData.progressiveLoad = this.renderConfig.progressiveLoad,
        this.data = t;
        var r = createNS("clipPath")
          , i = createNS("rect");
        i.setAttribute("width", t.w),
        i.setAttribute("height", t.h),
        i.setAttribute("x", 0),
        i.setAttribute("y", 0);
        var n = createElementID();
        r.setAttribute("id", n),
        r.appendChild(i),
        this.layerElement.setAttribute("clip-path", "url(" + getLocationHref() + "#" + n + ")"),
        e.appendChild(r),
        this.layers = t.layers,
        this.elements = createSizedArray(t.layers.length)
    }
    ,
    SVGRendererBase.prototype.destroy = function() {
        var t;
        this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""),
        this.layerElement = null,
        this.globalData.defs = null;
        var e = this.layers ? this.layers.length : 0;
        for (t = 0; t < e; t += 1)
            this.elements[t] && this.elements[t].destroy();
        this.elements.length = 0,
        this.destroyed = !0,
        this.animationItem = null
    }
    ,
    SVGRendererBase.prototype.updateContainerSize = function() {}
    ,
    SVGRendererBase.prototype.findIndexByInd = function(t) {
        var e = 0
          , r = this.layers.length;
        for (e = 0; e < r; e += 1)
            if (this.layers[e].ind === t)
                return e;
        return -1
    }
    ,
    SVGRendererBase.prototype.buildItem = function(t) {
        var e = this.elements;
        if (!e[t] && 99 !== this.layers[t].ty) {
            e[t] = !0;
            var r = this.createItem(this.layers[t]);
            if (e[t] = r,
            getExpressionsPlugin() && (0 === this.layers[t].ty && this.globalData.projectInterface.registerComposition(r),
            r.initExpressions()),
            this.appendElementInPos(r, t),
            this.layers[t].tt) {
                var i = "tp"in this.layers[t] ? this.findIndexByInd(this.layers[t].tp) : t - 1;
                if (-1 === i)
                    return;
                if (this.elements[i] && !0 !== this.elements[i]) {
                    var n = e[i].getMatte(this.layers[t].tt);
                    r.setMatte(n)
                } else
                    this.buildItem(i),
                    this.addPendingElement(r)
            }
        }
    }
    ,
    SVGRendererBase.prototype.checkPendingElements = function() {
        for (; this.pendingElements.length; ) {
            var t = this.pendingElements.pop();
            if (t.checkParenting(),
            t.data.tt)
                for (var e = 0, r = this.elements.length; e < r; ) {
                    if (this.elements[e] === t) {
                        var i = "tp"in t.data ? this.findIndexByInd(t.data.tp) : e - 1
                          , n = this.elements[i].getMatte(this.layers[e].tt);
                        t.setMatte(n);
                        break
                    }
                    e += 1
                }
        }
    }
    ,
    SVGRendererBase.prototype.renderFrame = function(t) {
        if (this.renderedFrame !== t && !this.destroyed) {
            var e;
            null === t ? t = this.renderedFrame : this.renderedFrame = t,
            this.globalData.frameNum = t,
            this.globalData.frameId += 1,
            this.globalData.projectInterface.currentFrame = t,
            this.globalData._mdf = !1;
            var r = this.layers.length;
            for (this.completeLayers || this.checkLayers(t),
            e = r - 1; e >= 0; e -= 1)
                (this.completeLayers || this.elements[e]) && this.elements[e].prepareFrame(t - this.layers[e].st);
            if (this.globalData._mdf)
                for (e = 0; e < r; e += 1)
                    (this.completeLayers || this.elements[e]) && this.elements[e].renderFrame()
        }
    }
    ,
    SVGRendererBase.prototype.appendElementInPos = function(t, e) {
        var r = t.getBaseElement();
        if (r) {
            for (var i, n = 0; n < e; )
                this.elements[n] && !0 !== this.elements[n] && this.elements[n].getBaseElement() && (i = this.elements[n].getBaseElement()),
                n += 1;
            i ? this.layerElement.insertBefore(r, i) : this.layerElement.appendChild(r)
        }
    }
    ,
    SVGRendererBase.prototype.hide = function() {
        this.layerElement.style.display = "none"
    }
    ,
    SVGRendererBase.prototype.show = function() {
        this.layerElement.style.display = "block"
    }
    ,
    extendPrototype([BaseElement, TransformElement, HierarchyElement, FrameElement, RenderableDOMElement], ICompElement),
    ICompElement.prototype.initElement = function(t, e, r) {
        this.initFrame(),
        this.initBaseData(t, e, r),
        this.initTransform(t, e, r),
        this.initRenderable(),
        this.initHierarchy(),
        this.initRendererElement(),
        this.createContainerElements(),
        this.createRenderableComponents(),
        !this.data.xt && e.progressiveLoad || this.buildAllItems(),
        this.hide()
    }
    ,
    ICompElement.prototype.prepareFrame = function(t) {
        if (this._mdf = !1,
        this.prepareRenderableFrame(t),
        this.prepareProperties(t, this.isInRange),
        this.isInRange || this.data.xt) {
            if (this.tm._placeholder)
                this.renderedFrame = t / this.data.sr;
            else {
                var e = this.tm.v;
                e === this.data.op && (e = this.data.op - 1),
                this.renderedFrame = e
            }
            var r, i = this.elements.length;
            for (this.completeLayers || this.checkLayers(this.renderedFrame),
            r = i - 1; r >= 0; r -= 1)
                (this.completeLayers || this.elements[r]) && (this.elements[r].prepareFrame(this.renderedFrame - this.layers[r].st),
                this.elements[r]._mdf && (this._mdf = !0))
        }
    }
    ,
    ICompElement.prototype.renderInnerContent = function() {
        var t, e = this.layers.length;
        for (t = 0; t < e; t += 1)
            (this.completeLayers || this.elements[t]) && this.elements[t].renderFrame()
    }
    ,
    ICompElement.prototype.setElements = function(t) {
        this.elements = t
    }
    ,
    ICompElement.prototype.getElements = function() {
        return this.elements
    }
    ,
    ICompElement.prototype.destroyElements = function() {
        var t, e = this.layers.length;
        for (t = 0; t < e; t += 1)
            this.elements[t] && this.elements[t].destroy()
    }
    ,
    ICompElement.prototype.destroy = function() {
        this.destroyElements(),
        this.destroyBaseElement()
    }
    ,
    extendPrototype([SVGRendererBase, ICompElement, SVGBaseElement], SVGCompElement),
    SVGCompElement.prototype.createComp = function(t) {
        return new SVGCompElement(t,this.globalData,this)
    }
    ,
    extendPrototype([SVGRendererBase], SVGRenderer),
    SVGRenderer.prototype.createComp = function(t) {
        return new SVGCompElement(t,this.globalData,this)
    }
    ,
    CVContextData.prototype.duplicate = function() {
        var t = 2 * this._length
          , e = this.savedOp;
        this.savedOp = createTypedArray("float32", t),
        this.savedOp.set(e);
        var r = 0;
        for (r = this._length; r < t; r += 1)
            this.saved[r] = createTypedArray("float32", 16);
        this._length = t
    }
    ,
    CVContextData.prototype.reset = function() {
        this.cArrPos = 0,
        this.cTr.reset(),
        this.cO = 1
    }
    ,
    CVContextData.prototype.popTransform = function() {
        var t, e = this.saved[this.cArrPos], r = this.cTr.props;
        for (t = 0; t < 16; t += 1)
            r[t] = e[t];
        return e
    }
    ,
    CVContextData.prototype.popOpacity = function() {
        var t = this.savedOp[this.cArrPos];
        return this.cO = t,
        t
    }
    ,
    CVContextData.prototype.pop = function() {
        return this.cArrPos -= 1,
        {
            transform: this.popTransform(),
            opacity: this.popOpacity()
        }
    }
    ,
    CVContextData.prototype.push = function() {
        var t, e = this.cTr.props;
        this._length <= this.cArrPos && this.duplicate();
        var r = this.saved[this.cArrPos];
        for (t = 0; t < 16; t += 1)
            r[t] = e[t];
        this.savedOp[this.cArrPos] = this.cO,
        this.cArrPos += 1
    }
    ,
    CVContextData.prototype.getTransform = function() {
        return this.cTr
    }
    ,
    CVContextData.prototype.getOpacity = function() {
        return this.cO
    }
    ,
    CVContextData.prototype.setOpacity = function(t) {
        this.cO = t
    }
    ,
    ShapeTransformManager.prototype = {
        addTransformSequence: function(t) {
            var e, r = t.length, i = "_";
            for (e = 0; e < r; e += 1)
                i += t[e].transform.key + "_";
            var n = this.sequences[i];
            return n || (n = {
                transforms: [].concat(t),
                finalTransform: new Matrix,
                _mdf: !1
            },
            this.sequences[i] = n,
            this.sequenceList.push(n)),
            n
        },
        processSequence: function(t, e) {
            for (var r, i = 0, n = t.transforms.length, s = e; i < n && !e; ) {
                if (t.transforms[i].transform.mProps._mdf) {
                    s = !0;
                    break
                }
                i += 1
            }
            if (s)
                for (t.finalTransform.reset(),
                i = n - 1; i >= 0; i -= 1)
                    r = t.transforms[i].transform.mProps.v.props,
                    t.finalTransform.transform(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11], r[12], r[13], r[14], r[15]);
            t._mdf = s
        },
        processSequences: function(t) {
            var e, r = this.sequenceList.length;
            for (e = 0; e < r; e += 1)
                this.processSequence(this.sequenceList[e], t)
        },
        getNewKey: function() {
            return this.transform_key_count += 1,
            "_" + this.transform_key_count
        }
    };
    var lumaLoader = function() {
        function t() {
            var t, s, a;
            r || (t = createNS("svg"),
            s = createNS("filter"),
            a = createNS("feColorMatrix"),
            s.setAttribute("id", e),
            a.setAttribute("type", "matrix"),
            a.setAttribute("color-interpolation-filters", "sRGB"),
            a.setAttribute("values", "0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0"),
            s.appendChild(a),
            t.appendChild(s),
            t.setAttribute("id", e + "_svg"),
            featureSupport.svgLumaHidden && (t.style.display = "none"),
            n = t,
            document.body.appendChild(n),
            r = createTag("canvas"),
            (i = r.getContext("2d")).filter = "url(#" + e + ")",
            i.fillStyle = "rgba(0,0,0,0)",
            i.fillRect(0, 0, 1, 1))
        }
        var e = "__lottie_element_luma_buffer"
          , r = null
          , i = null
          , n = null;
        return {
            load: t,
            get: function(n) {
                return r || t(),
                r.width = n.width,
                r.height = n.height,
                i.filter = "url(#" + e + ")",
                r
            }
        }
    }
      , assetLoader = {
        loadLumaCanvas: lumaLoader.load,
        getLumaCanvas: lumaLoader.get,
        createCanvas: createCanvas
    };
    CVEffects.prototype.renderFrame = function() {}
    ,
    CVMaskElement.prototype.renderFrame = function() {
        if (this.hasMasks) {
            var t, e, r, i, n = this.element.finalTransform.mat, s = this.element.canvasContext, a = this.masksProperties.length;
            for (s.beginPath(),
            t = 0; t < a; t += 1)
                if ("n" !== this.masksProperties[t].mode) {
                    var o;
                    this.masksProperties[t].inv && (s.moveTo(0, 0),
                    s.lineTo(this.element.globalData.compSize.w, 0),
                    s.lineTo(this.element.globalData.compSize.w, this.element.globalData.compSize.h),
                    s.lineTo(0, this.element.globalData.compSize.h),
                    s.lineTo(0, 0)),
                    i = this.viewData[t].v,
                    e = n.applyToPointArray(i.v[0][0], i.v[0][1], 0),
                    s.moveTo(e[0], e[1]);
                    var l = i._length;
                    for (o = 1; o < l; o += 1)
                        r = n.applyToTriplePoints(i.o[o - 1], i.i[o], i.v[o]),
                        s.bezierCurveTo(r[0], r[1], r[2], r[3], r[4], r[5]);
                    r = n.applyToTriplePoints(i.o[o - 1], i.i[0], i.v[0]),
                    s.bezierCurveTo(r[0], r[1], r[2], r[3], r[4], r[5])
                }
            this.element.globalData.renderer.save(!0),
            s.clip()
        }
    }
    ,
    CVMaskElement.prototype.getMaskProperty = MaskElement.prototype.getMaskProperty,
    CVMaskElement.prototype.destroy = function() {
        this.element = null
    }
    ;
    var operationsMap = {
        1: "source-in",
        2: "source-out",
        3: "source-in",
        4: "source-out"
    };
    CVBaseElement.prototype = {
        createElements: function() {},
        initRendererElement: function() {},
        createContainerElements: function() {
            if (this.data.tt >= 1) {
                this.buffers = [];
                var t = this.globalData.canvasContext
                  , e = assetLoader.createCanvas(t.canvas.width, t.canvas.height);
                this.buffers.push(e);
                var r = assetLoader.createCanvas(t.canvas.width, t.canvas.height);
                this.buffers.push(r),
                this.data.tt >= 3 && !document._isProxy && assetLoader.loadLumaCanvas()
            }
            this.canvasContext = this.globalData.canvasContext,
            this.transformCanvas = this.globalData.transformCanvas,
            this.renderableEffectsManager = new CVEffects(this)
        },
        createContent: function() {},
        setBlendMode: function() {
            var t = this.globalData;
            if (t.blendMode !== this.data.bm) {
                t.blendMode = this.data.bm;
                var e = getBlendMode(this.data.bm);
                t.canvasContext.globalCompositeOperation = e
            }
        },
        createRenderableComponents: function() {
            this.maskManager = new CVMaskElement(this.data,this)
        },
        hideElement: function() {
            this.hidden || this.isInRange && !this.isTransparent || (this.hidden = !0)
        },
        showElement: function() {
            this.isInRange && !this.isTransparent && (this.hidden = !1,
            this._isFirstFrame = !0,
            this.maskManager._isFirstFrame = !0)
        },
        clearCanvas: function(t) {
            t.clearRect(this.transformCanvas.tx, this.transformCanvas.ty, this.transformCanvas.w * this.transformCanvas.sx, this.transformCanvas.h * this.transformCanvas.sy)
        },
        prepareLayer: function() {
            if (this.data.tt >= 1) {
                var t = this.buffers[0].getContext("2d");
                this.clearCanvas(t),
                t.drawImage(this.canvasContext.canvas, 0, 0),
                this.currentTransform = this.canvasContext.getTransform(),
                this.canvasContext.setTransform(1, 0, 0, 1, 0, 0),
                this.clearCanvas(this.canvasContext),
                this.canvasContext.setTransform(this.currentTransform)
            }
        },
        exitLayer: function() {
            if (this.data.tt >= 1) {
                var t = this.buffers[1]
                  , e = t.getContext("2d");
                if (this.clearCanvas(e),
                e.drawImage(this.canvasContext.canvas, 0, 0),
                this.canvasContext.setTransform(1, 0, 0, 1, 0, 0),
                this.clearCanvas(this.canvasContext),
                this.canvasContext.setTransform(this.currentTransform),
                this.comp.getElementById("tp"in this.data ? this.data.tp : this.data.ind - 1).renderFrame(!0),
                this.canvasContext.setTransform(1, 0, 0, 1, 0, 0),
                this.data.tt >= 3 && !document._isProxy) {
                    var r = assetLoader.getLumaCanvas(this.canvasContext.canvas);
                    r.getContext("2d").drawImage(this.canvasContext.canvas, 0, 0),
                    this.clearCanvas(this.canvasContext),
                    this.canvasContext.drawImage(r, 0, 0)
                }
                this.canvasContext.globalCompositeOperation = operationsMap[this.data.tt],
                this.canvasContext.drawImage(t, 0, 0),
                this.canvasContext.globalCompositeOperation = "destination-over",
                this.canvasContext.drawImage(this.buffers[0], 0, 0),
                this.canvasContext.setTransform(this.currentTransform),
                this.canvasContext.globalCompositeOperation = "source-over"
            }
        },
        renderFrame: function(t) {
            if (!this.hidden && !this.data.hd && (1 !== this.data.td || t)) {
                this.renderTransform(),
                this.renderRenderable(),
                this.setBlendMode();
                var e = 0 === this.data.ty;
                this.prepareLayer(),
                this.globalData.renderer.save(e),
                this.globalData.renderer.ctxTransform(this.finalTransform.mat.props),
                this.globalData.renderer.ctxOpacity(this.finalTransform.mProp.o.v),
                this.renderInnerContent(),
                this.globalData.renderer.restore(e),
                this.exitLayer(),
                this.maskManager.hasMasks && this.globalData.renderer.restore(!0),
                this._isFirstFrame && (this._isFirstFrame = !1)
            }
        },
        destroy: function() {
            this.canvasContext = null,
            this.data = null,
            this.globalData = null,
            this.maskManager.destroy()
        },
        mHelper: new Matrix
    },
    CVBaseElement.prototype.hide = CVBaseElement.prototype.hideElement,
    CVBaseElement.prototype.show = CVBaseElement.prototype.showElement,
    CVShapeData.prototype.setAsAnimated = SVGShapeData.prototype.setAsAnimated,
    extendPrototype([BaseElement, TransformElement, CVBaseElement, IShapeElement, HierarchyElement, FrameElement, RenderableElement], CVShapeElement),
    CVShapeElement.prototype.initElement = RenderableDOMElement.prototype.initElement,
    CVShapeElement.prototype.transformHelper = {
        opacity: 1,
        _opMdf: !1
    },
    CVShapeElement.prototype.dashResetter = [],
    CVShapeElement.prototype.createContent = function() {
        this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, !0, [])
    }
    ,
    CVShapeElement.prototype.createStyleElement = function(t, e) {
        var r = {
            data: t,
            type: t.ty,
            preTransforms: this.transformsManager.addTransformSequence(e),
            transforms: [],
            elements: [],
            closed: !0 === t.hd
        }
          , i = {};
        if ("fl" === t.ty || "st" === t.ty ? (i.c = PropertyFactory.getProp(this, t.c, 1, 255, this),
        i.c.k || (r.co = "rgb(" + bmFloor(i.c.v[0]) + "," + bmFloor(i.c.v[1]) + "," + bmFloor(i.c.v[2]) + ")")) : "gf" !== t.ty && "gs" !== t.ty || (i.s = PropertyFactory.getProp(this, t.s, 1, null, this),
        i.e = PropertyFactory.getProp(this, t.e, 1, null, this),
        i.h = PropertyFactory.getProp(this, t.h || {
            k: 0
        }, 0, .01, this),
        i.a = PropertyFactory.getProp(this, t.a || {
            k: 0
        }, 0, degToRads, this),
        i.g = new GradientProperty(this,t.g,this)),
        i.o = PropertyFactory.getProp(this, t.o, 0, .01, this),
        "st" === t.ty || "gs" === t.ty) {
            if (r.lc = lineCapEnum[t.lc || 2],
            r.lj = lineJoinEnum[t.lj || 2],
            1 == t.lj && (r.ml = t.ml),
            i.w = PropertyFactory.getProp(this, t.w, 0, null, this),
            i.w.k || (r.wi = i.w.v),
            t.d) {
                var n = new DashProperty(this,t.d,"canvas",this);
                i.d = n,
                i.d.k || (r.da = i.d.dashArray,
                r.do = i.d.dashoffset[0])
            }
        } else
            r.r = 2 === t.r ? "evenodd" : "nonzero";
        return this.stylesList.push(r),
        i.style = r,
        i
    }
    ,
    CVShapeElement.prototype.createGroupElement = function() {
        return {
            it: [],
            prevViewData: []
        }
    }
    ,
    CVShapeElement.prototype.createTransformElement = function(t) {
        return {
            transform: {
                opacity: 1,
                _opMdf: !1,
                key: this.transformsManager.getNewKey(),
                op: PropertyFactory.getProp(this, t.o, 0, .01, this),
                mProps: TransformPropertyFactory.getTransformProperty(this, t, this)
            }
        }
    }
    ,
    CVShapeElement.prototype.createShapeElement = function(t) {
        var e = new CVShapeData(this,t,this.stylesList,this.transformsManager);
        return this.shapes.push(e),
        this.addShapeToModifiers(e),
        e
    }
    ,
    CVShapeElement.prototype.reloadShapes = function() {
        var t;
        this._isFirstFrame = !0;
        var e = this.itemsData.length;
        for (t = 0; t < e; t += 1)
            this.prevViewData[t] = this.itemsData[t];
        for (this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, !0, []),
        e = this.dynamicProperties.length,
        t = 0; t < e; t += 1)
            this.dynamicProperties[t].getValue();
        this.renderModifiers(),
        this.transformsManager.processSequences(this._isFirstFrame)
    }
    ,
    CVShapeElement.prototype.addTransformToStyleList = function(t) {
        var e, r = this.stylesList.length;
        for (e = 0; e < r; e += 1)
            this.stylesList[e].closed || this.stylesList[e].transforms.push(t)
    }
    ,
    CVShapeElement.prototype.removeTransformFromStyleList = function() {
        var t, e = this.stylesList.length;
        for (t = 0; t < e; t += 1)
            this.stylesList[t].closed || this.stylesList[t].transforms.pop()
    }
    ,
    CVShapeElement.prototype.closeStyles = function(t) {
        var e, r = t.length;
        for (e = 0; e < r; e += 1)
            t[e].closed = !0
    }
    ,
    CVShapeElement.prototype.searchShapes = function(t, e, r, i, n) {
        var s, a, o, l, h, p, c = t.length - 1, f = [], u = [], d = [].concat(n);
        for (s = c; s >= 0; s -= 1) {
            if ((l = this.searchProcessedElement(t[s])) ? e[s] = r[l - 1] : t[s]._shouldRender = i,
            "fl" === t[s].ty || "st" === t[s].ty || "gf" === t[s].ty || "gs" === t[s].ty)
                l ? e[s].style.closed = !1 : e[s] = this.createStyleElement(t[s], d),
                f.push(e[s].style);
            else if ("gr" === t[s].ty) {
                if (l)
                    for (o = e[s].it.length,
                    a = 0; a < o; a += 1)
                        e[s].prevViewData[a] = e[s].it[a];
                else
                    e[s] = this.createGroupElement(t[s]);
                this.searchShapes(t[s].it, e[s].it, e[s].prevViewData, i, d)
            } else
                "tr" === t[s].ty ? (l || (p = this.createTransformElement(t[s]),
                e[s] = p),
                d.push(e[s]),
                this.addTransformToStyleList(e[s])) : "sh" === t[s].ty || "rc" === t[s].ty || "el" === t[s].ty || "sr" === t[s].ty ? l || (e[s] = this.createShapeElement(t[s])) : "tm" === t[s].ty || "rd" === t[s].ty || "pb" === t[s].ty || "zz" === t[s].ty || "op" === t[s].ty ? (l ? (h = e[s]).closed = !1 : ((h = ShapeModifiers.getModifier(t[s].ty)).init(this, t[s]),
                e[s] = h,
                this.shapeModifiers.push(h)),
                u.push(h)) : "rp" === t[s].ty && (l ? (h = e[s]).closed = !0 : (h = ShapeModifiers.getModifier(t[s].ty),
                e[s] = h,
                h.init(this, t, s, e),
                this.shapeModifiers.push(h),
                i = !1),
                u.push(h));
            this.addProcessedElement(t[s], s + 1)
        }
        for (this.removeTransformFromStyleList(),
        this.closeStyles(f),
        c = u.length,
        s = 0; s < c; s += 1)
            u[s].closed = !0
    }
    ,
    CVShapeElement.prototype.renderInnerContent = function() {
        this.transformHelper.opacity = 1,
        this.transformHelper._opMdf = !1,
        this.renderModifiers(),
        this.transformsManager.processSequences(this._isFirstFrame),
        this.renderShape(this.transformHelper, this.shapesData, this.itemsData, !0)
    }
    ,
    CVShapeElement.prototype.renderShapeTransform = function(t, e) {
        (t._opMdf || e.op._mdf || this._isFirstFrame) && (e.opacity = t.opacity,
        e.opacity *= e.op.v,
        e._opMdf = !0)
    }
    ,
    CVShapeElement.prototype.drawLayer = function() {
        var t, e, r, i, n, s, a, o, l, h = this.stylesList.length, p = this.globalData.renderer, c = this.globalData.canvasContext;
        for (t = 0; t < h; t += 1)
            if (("st" !== (o = (l = this.stylesList[t]).type) && "gs" !== o || 0 !== l.wi) && l.data._shouldRender && 0 !== l.coOp && 0 !== this.globalData.currentGlobalAlpha) {
                for (p.save(),
                s = l.elements,
                "st" === o || "gs" === o ? (c.strokeStyle = "st" === o ? l.co : l.grd,
                c.lineWidth = l.wi,
                c.lineCap = l.lc,
                c.lineJoin = l.lj,
                c.miterLimit = l.ml || 0) : c.fillStyle = "fl" === o ? l.co : l.grd,
                p.ctxOpacity(l.coOp),
                "st" !== o && "gs" !== o && c.beginPath(),
                p.ctxTransform(l.preTransforms.finalTransform.props),
                r = s.length,
                e = 0; e < r; e += 1) {
                    for ("st" !== o && "gs" !== o || (c.beginPath(),
                    l.da && (c.setLineDash(l.da),
                    c.lineDashOffset = l.do)),
                    n = (a = s[e].trNodes).length,
                    i = 0; i < n; i += 1)
                        "m" === a[i].t ? c.moveTo(a[i].p[0], a[i].p[1]) : "c" === a[i].t ? c.bezierCurveTo(a[i].pts[0], a[i].pts[1], a[i].pts[2], a[i].pts[3], a[i].pts[4], a[i].pts[5]) : c.closePath();
                    "st" !== o && "gs" !== o || (c.stroke(),
                    l.da && c.setLineDash(this.dashResetter))
                }
                "st" !== o && "gs" !== o && c.fill(l.r),
                p.restore()
            }
    }
    ,
    CVShapeElement.prototype.renderShape = function(t, e, r, i) {
        var n, s;
        for (s = t,
        n = e.length - 1; n >= 0; n -= 1)
            "tr" === e[n].ty ? (s = r[n].transform,
            this.renderShapeTransform(t, s)) : "sh" === e[n].ty || "el" === e[n].ty || "rc" === e[n].ty || "sr" === e[n].ty ? this.renderPath(e[n], r[n]) : "fl" === e[n].ty ? this.renderFill(e[n], r[n], s) : "st" === e[n].ty ? this.renderStroke(e[n], r[n], s) : "gf" === e[n].ty || "gs" === e[n].ty ? this.renderGradientFill(e[n], r[n], s) : "gr" === e[n].ty ? this.renderShape(s, e[n].it, r[n].it) : e[n].ty;
        i && this.drawLayer()
    }
    ,
    CVShapeElement.prototype.renderStyledShape = function(t, e) {
        if (this._isFirstFrame || e._mdf || t.transforms._mdf) {
            var r, i, n, s = t.trNodes, a = e.paths, o = a._length;
            s.length = 0;
            var l = t.transforms.finalTransform;
            for (n = 0; n < o; n += 1) {
                var h = a.shapes[n];
                if (h && h.v) {
                    for (i = h._length,
                    r = 1; r < i; r += 1)
                        1 === r && s.push({
                            t: "m",
                            p: l.applyToPointArray(h.v[0][0], h.v[0][1], 0)
                        }),
                        s.push({
                            t: "c",
                            pts: l.applyToTriplePoints(h.o[r - 1], h.i[r], h.v[r])
                        });
                    1 === i && s.push({
                        t: "m",
                        p: l.applyToPointArray(h.v[0][0], h.v[0][1], 0)
                    }),
                    h.c && i && (s.push({
                        t: "c",
                        pts: l.applyToTriplePoints(h.o[r - 1], h.i[0], h.v[0])
                    }),
                    s.push({
                        t: "z"
                    }))
                }
            }
            t.trNodes = s
        }
    }
    ,
    CVShapeElement.prototype.renderPath = function(t, e) {
        if (!0 !== t.hd && t._shouldRender) {
            var r, i = e.styledShapes.length;
            for (r = 0; r < i; r += 1)
                this.renderStyledShape(e.styledShapes[r], e.sh)
        }
    }
    ,
    CVShapeElement.prototype.renderFill = function(t, e, r) {
        var i = e.style;
        (e.c._mdf || this._isFirstFrame) && (i.co = "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"),
        (e.o._mdf || r._opMdf || this._isFirstFrame) && (i.coOp = e.o.v * r.opacity)
    }
    ,
    CVShapeElement.prototype.renderGradientFill = function(t, e, r) {
        var i, n = e.style;
        if (!n.grd || e.g._mdf || e.s._mdf || e.e._mdf || 1 !== t.t && (e.h._mdf || e.a._mdf)) {
            var s, a = this.globalData.canvasContext, o = e.s.v, l = e.e.v;
            if (1 === t.t)
                i = a.createLinearGradient(o[0], o[1], l[0], l[1]);
            else {
                var h = Math.sqrt(Math.pow(o[0] - l[0], 2) + Math.pow(o[1] - l[1], 2))
                  , p = Math.atan2(l[1] - o[1], l[0] - o[0])
                  , c = e.h.v;
                c >= 1 ? c = .99 : c <= -1 && (c = -.99);
                var f = h * c
                  , u = Math.cos(p + e.a.v) * f + o[0]
                  , d = Math.sin(p + e.a.v) * f + o[1];
                i = a.createRadialGradient(u, d, 0, o[0], o[1], h)
            }
            var m = t.g.p
              , g = e.g.c
              , y = 1;
            for (s = 0; s < m; s += 1)
                e.g._hasOpacity && e.g._collapsable && (y = e.g.o[2 * s + 1]),
                i.addColorStop(g[4 * s] / 100, "rgba(" + g[4 * s + 1] + "," + g[4 * s + 2] + "," + g[4 * s + 3] + "," + y + ")");
            n.grd = i
        }
        n.coOp = e.o.v * r.opacity
    }
    ,
    CVShapeElement.prototype.renderStroke = function(t, e, r) {
        var i = e.style
          , n = e.d;
        n && (n._mdf || this._isFirstFrame) && (i.da = n.dashArray,
        i.do = n.dashoffset[0]),
        (e.c._mdf || this._isFirstFrame) && (i.co = "rgb(" + bmFloor(e.c.v[0]) + "," + bmFloor(e.c.v[1]) + "," + bmFloor(e.c.v[2]) + ")"),
        (e.o._mdf || r._opMdf || this._isFirstFrame) && (i.coOp = e.o.v * r.opacity),
        (e.w._mdf || this._isFirstFrame) && (i.wi = e.w.v)
    }
    ,
    CVShapeElement.prototype.destroy = function() {
        this.shapesData = null,
        this.globalData = null,
        this.canvasContext = null,
        this.stylesList.length = 0,
        this.itemsData.length = 0
    }
    ,
    extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement, ITextElement], CVTextElement),
    CVTextElement.prototype.tHelper = createTag("canvas").getContext("2d"),
    CVTextElement.prototype.buildNewText = function() {
        var t = this.textProperty.currentData;
        this.renderedLetters = createSizedArray(t.l ? t.l.length : 0);
        var e = !1;
        t.fc ? (e = !0,
        this.values.fill = this.buildColor(t.fc)) : this.values.fill = "rgba(0,0,0,0)",
        this.fill = e;
        var r = !1;
        t.sc && (r = !0,
        this.values.stroke = this.buildColor(t.sc),
        this.values.sWidth = t.sw);
        var i, n, s, a, o, l, h, p, c, f, u, d, m = this.globalData.fontManager.getFontByName(t.f), g = t.l, y = this.mHelper;
        this.stroke = r,
        this.values.fValue = t.finalSize + "px " + this.globalData.fontManager.getFontByName(t.f).fFamily,
        n = t.finalText.length;
        var v = this.data.singleShape
          , b = .001 * t.tr * t.finalSize
          , x = 0
          , S = 0
          , P = !0
          , E = 0;
        for (i = 0; i < n; i += 1) {
            a = (s = this.globalData.fontManager.getCharData(t.finalText[i], m.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily)) && s.data || {},
            y.reset(),
            v && g[i].n && (x = -b,
            S += t.yOffset,
            S += P ? 1 : 0,
            P = !1),
            c = (h = a.shapes ? a.shapes[0].it : []).length,
            y.scale(t.finalSize / 100, t.finalSize / 100),
            v && this.applyTextPropertiesToMatrix(t, y, g[i].line, x, S),
            u = createSizedArray(c - 1);
            var C = 0;
            for (p = 0; p < c; p += 1)
                if ("sh" === h[p].ty) {
                    for (l = h[p].ks.k.i.length,
                    f = h[p].ks.k,
                    d = [],
                    o = 1; o < l; o += 1)
                        1 === o && d.push(y.applyToX(f.v[0][0], f.v[0][1], 0), y.applyToY(f.v[0][0], f.v[0][1], 0)),
                        d.push(y.applyToX(f.o[o - 1][0], f.o[o - 1][1], 0), y.applyToY(f.o[o - 1][0], f.o[o - 1][1], 0), y.applyToX(f.i[o][0], f.i[o][1], 0), y.applyToY(f.i[o][0], f.i[o][1], 0), y.applyToX(f.v[o][0], f.v[o][1], 0), y.applyToY(f.v[o][0], f.v[o][1], 0));
                    d.push(y.applyToX(f.o[o - 1][0], f.o[o - 1][1], 0), y.applyToY(f.o[o - 1][0], f.o[o - 1][1], 0), y.applyToX(f.i[0][0], f.i[0][1], 0), y.applyToY(f.i[0][0], f.i[0][1], 0), y.applyToX(f.v[0][0], f.v[0][1], 0), y.applyToY(f.v[0][0], f.v[0][1], 0)),
                    u[C] = d,
                    C += 1
                }
            v && (x += g[i].l,
            x += b),
            this.textSpans[E] ? this.textSpans[E].elem = u : this.textSpans[E] = {
                elem: u
            },
            E += 1
        }
    }
    ,
    CVTextElement.prototype.renderInnerContent = function() {
        var t, e, r, i, n, s, a = this.canvasContext;
        a.font = this.values.fValue,
        a.lineCap = "butt",
        a.lineJoin = "miter",
        a.miterLimit = 4,
        this.data.singleShape || this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag);
        var o, l = this.textAnimator.renderedLetters, h = this.textProperty.currentData.l;
        e = h.length;
        var p, c, f = null, u = null, d = null;
        for (t = 0; t < e; t += 1)
            if (!h[t].n) {
                if ((o = l[t]) && (this.globalData.renderer.save(),
                this.globalData.renderer.ctxTransform(o.p),
                this.globalData.renderer.ctxOpacity(o.o)),
                this.fill) {
                    for (o && o.fc ? f !== o.fc && (f = o.fc,
                    a.fillStyle = o.fc) : f !== this.values.fill && (f = this.values.fill,
                    a.fillStyle = this.values.fill),
                    i = (p = this.textSpans[t].elem).length,
                    this.globalData.canvasContext.beginPath(),
                    r = 0; r < i; r += 1)
                        for (s = (c = p[r]).length,
                        this.globalData.canvasContext.moveTo(c[0], c[1]),
                        n = 2; n < s; n += 6)
                            this.globalData.canvasContext.bezierCurveTo(c[n], c[n + 1], c[n + 2], c[n + 3], c[n + 4], c[n + 5]);
                    this.globalData.canvasContext.closePath(),
                    this.globalData.canvasContext.fill()
                }
                if (this.stroke) {
                    for (o && o.sw ? d !== o.sw && (d = o.sw,
                    a.lineWidth = o.sw) : d !== this.values.sWidth && (d = this.values.sWidth,
                    a.lineWidth = this.values.sWidth),
                    o && o.sc ? u !== o.sc && (u = o.sc,
                    a.strokeStyle = o.sc) : u !== this.values.stroke && (u = this.values.stroke,
                    a.strokeStyle = this.values.stroke),
                    i = (p = this.textSpans[t].elem).length,
                    this.globalData.canvasContext.beginPath(),
                    r = 0; r < i; r += 1)
                        for (s = (c = p[r]).length,
                        this.globalData.canvasContext.moveTo(c[0], c[1]),
                        n = 2; n < s; n += 6)
                            this.globalData.canvasContext.bezierCurveTo(c[n], c[n + 1], c[n + 2], c[n + 3], c[n + 4], c[n + 5]);
                    this.globalData.canvasContext.closePath(),
                    this.globalData.canvasContext.stroke()
                }
                o && this.globalData.renderer.restore()
            }
    }
    ,
    extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement], CVImageElement),
    CVImageElement.prototype.initElement = SVGShapeElement.prototype.initElement,
    CVImageElement.prototype.prepareFrame = IImageElement.prototype.prepareFrame,
    CVImageElement.prototype.createContent = function() {
        if (this.img.width && (this.assetData.w !== this.img.width || this.assetData.h !== this.img.height)) {
            var t = createTag("canvas");
            t.width = this.assetData.w,
            t.height = this.assetData.h;
            var e, r, i = t.getContext("2d"), n = this.img.width, s = this.img.height, a = n / s, o = this.assetData.w / this.assetData.h, l = this.assetData.pr || this.globalData.renderConfig.imagePreserveAspectRatio;
            a > o && "xMidYMid slice" === l || a < o && "xMidYMid slice" !== l ? e = (r = s) * o : r = (e = n) / o,
            i.drawImage(this.img, (n - e) / 2, (s - r) / 2, e, r, 0, 0, this.assetData.w, this.assetData.h),
            this.img = t
        }
    }
    ,
    CVImageElement.prototype.renderInnerContent = function() {
        this.canvasContext.drawImage(this.img, 0, 0)
    }
    ,
    CVImageElement.prototype.destroy = function() {
        this.img = null
    }
    ,
    extendPrototype([BaseElement, TransformElement, CVBaseElement, HierarchyElement, FrameElement, RenderableElement], CVSolidElement),
    CVSolidElement.prototype.initElement = SVGShapeElement.prototype.initElement,
    CVSolidElement.prototype.prepareFrame = IImageElement.prototype.prepareFrame,
    CVSolidElement.prototype.renderInnerContent = function() {
        var t = this.canvasContext;
        t.fillStyle = this.data.sc,
        t.fillRect(0, 0, this.data.sw, this.data.sh)
    }
    ,
    extendPrototype([BaseRenderer], CanvasRendererBase),
    CanvasRendererBase.prototype.createShape = function(t) {
        return new CVShapeElement(t,this.globalData,this)
    }
    ,
    CanvasRendererBase.prototype.createText = function(t) {
        return new CVTextElement(t,this.globalData,this)
    }
    ,
    CanvasRendererBase.prototype.createImage = function(t) {
        return new CVImageElement(t,this.globalData,this)
    }
    ,
    CanvasRendererBase.prototype.createSolid = function(t) {
        return new CVSolidElement(t,this.globalData,this)
    }
    ,
    CanvasRendererBase.prototype.createNull = SVGRenderer.prototype.createNull,
    CanvasRendererBase.prototype.ctxTransform = function(t) {
        if (1 !== t[0] || 0 !== t[1] || 0 !== t[4] || 1 !== t[5] || 0 !== t[12] || 0 !== t[13])
            if (this.renderConfig.clearCanvas) {
                this.transformMat.cloneFromProps(t);
                var e = this.contextData.getTransform()
                  , r = e.props;
                this.transformMat.transform(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10], r[11], r[12], r[13], r[14], r[15]),
                e.cloneFromProps(this.transformMat.props);
                var i = e.props;
                this.canvasContext.setTransform(i[0], i[1], i[4], i[5], i[12], i[13])
            } else
                this.canvasContext.transform(t[0], t[1], t[4], t[5], t[12], t[13])
    }
    ,
    CanvasRendererBase.prototype.ctxOpacity = function(t) {
        var e = this.contextData.getOpacity();
        if (!this.renderConfig.clearCanvas)
            return this.canvasContext.globalAlpha *= t < 0 ? 0 : t,
            void (this.globalData.currentGlobalAlpha = e);
        e *= t < 0 ? 0 : t,
        this.contextData.setOpacity(e),
        this.globalData.currentGlobalAlpha !== e && (this.canvasContext.globalAlpha = e,
        this.globalData.currentGlobalAlpha = e)
    }
    ,
    CanvasRendererBase.prototype.reset = function() {
        this.renderConfig.clearCanvas ? this.contextData.reset() : this.canvasContext.restore()
    }
    ,
    CanvasRendererBase.prototype.save = function(t) {
        this.renderConfig.clearCanvas ? (t && this.canvasContext.save(),
        this.contextData.push()) : this.canvasContext.save()
    }
    ,
    CanvasRendererBase.prototype.restore = function(t) {
        if (this.renderConfig.clearCanvas) {
            t && (this.canvasContext.restore(),
            this.globalData.blendMode = "source-over");
            var e = this.contextData.pop()
              , r = e.transform
              , i = e.opacity;
            this.canvasContext.setTransform(r[0], r[1], r[4], r[5], r[12], r[13]),
            this.globalData.currentGlobalAlpha !== i && (this.canvasContext.globalAlpha = i,
            this.globalData.currentGlobalAlpha = i)
        } else
            this.canvasContext.restore()
    }
    ,
    CanvasRendererBase.prototype.configAnimation = function(t) {
        if (this.animationItem.wrapper) {
            this.animationItem.container = createTag("canvas");
            var e = this.animationItem.container.style;
            e.width = "100%",
            e.height = "100%";
            var r = "0px 0px 0px";
            e.transformOrigin = r,
            e.mozTransformOrigin = r,
            e.webkitTransformOrigin = r,
            e["-webkit-transform"] = r,
            e.contentVisibility = this.renderConfig.contentVisibility,
            this.animationItem.wrapper.appendChild(this.animationItem.container),
            this.canvasContext = this.animationItem.container.getContext("2d"),
            this.renderConfig.className && this.animationItem.container.setAttribute("class", this.renderConfig.className),
            this.renderConfig.id && this.animationItem.container.setAttribute("id", this.renderConfig.id)
        } else
            this.canvasContext = this.renderConfig.context;
        this.data = t,
        this.layers = t.layers,
        this.transformCanvas = {
            w: t.w,
            h: t.h,
            sx: 0,
            sy: 0,
            tx: 0,
            ty: 0
        },
        this.setupGlobalData(t, document.body),
        this.globalData.canvasContext = this.canvasContext,
        this.globalData.renderer = this,
        this.globalData.isDashed = !1,
        this.globalData.progressiveLoad = this.renderConfig.progressiveLoad,
        this.globalData.transformCanvas = this.transformCanvas,
        this.elements = createSizedArray(t.layers.length),
        this.updateContainerSize()
    }
    ,
    CanvasRendererBase.prototype.updateContainerSize = function(t, e) {
        var r, i, n, s;
        if (this.reset(),
        t ? (r = t,
        i = e,
        this.canvasContext.canvas.width = r,
        this.canvasContext.canvas.height = i) : (this.animationItem.wrapper && this.animationItem.container ? (r = this.animationItem.wrapper.offsetWidth,
        i = this.animationItem.wrapper.offsetHeight) : (r = this.canvasContext.canvas.width,
        i = this.canvasContext.canvas.height),
        this.canvasContext.canvas.width = r * this.renderConfig.dpr,
        this.canvasContext.canvas.height = i * this.renderConfig.dpr),
        -1 !== this.renderConfig.preserveAspectRatio.indexOf("meet") || -1 !== this.renderConfig.preserveAspectRatio.indexOf("slice")) {
            var a = this.renderConfig.preserveAspectRatio.split(" ")
              , o = a[1] || "meet"
              , l = a[0] || "xMidYMid"
              , h = l.substr(0, 4)
              , p = l.substr(4);
            n = r / i,
            (s = this.transformCanvas.w / this.transformCanvas.h) > n && "meet" === o || s < n && "slice" === o ? (this.transformCanvas.sx = r / (this.transformCanvas.w / this.renderConfig.dpr),
            this.transformCanvas.sy = r / (this.transformCanvas.w / this.renderConfig.dpr)) : (this.transformCanvas.sx = i / (this.transformCanvas.h / this.renderConfig.dpr),
            this.transformCanvas.sy = i / (this.transformCanvas.h / this.renderConfig.dpr)),
            this.transformCanvas.tx = "xMid" === h && (s < n && "meet" === o || s > n && "slice" === o) ? (r - this.transformCanvas.w * (i / this.transformCanvas.h)) / 2 * this.renderConfig.dpr : "xMax" === h && (s < n && "meet" === o || s > n && "slice" === o) ? (r - this.transformCanvas.w * (i / this.transformCanvas.h)) * this.renderConfig.dpr : 0,
            this.transformCanvas.ty = "YMid" === p && (s > n && "meet" === o || s < n && "slice" === o) ? (i - this.transformCanvas.h * (r / this.transformCanvas.w)) / 2 * this.renderConfig.dpr : "YMax" === p && (s > n && "meet" === o || s < n && "slice" === o) ? (i - this.transformCanvas.h * (r / this.transformCanvas.w)) * this.renderConfig.dpr : 0
        } else
            "none" === this.renderConfig.preserveAspectRatio ? (this.transformCanvas.sx = r / (this.transformCanvas.w / this.renderConfig.dpr),
            this.transformCanvas.sy = i / (this.transformCanvas.h / this.renderConfig.dpr),
            this.transformCanvas.tx = 0,
            this.transformCanvas.ty = 0) : (this.transformCanvas.sx = this.renderConfig.dpr,
            this.transformCanvas.sy = this.renderConfig.dpr,
            this.transformCanvas.tx = 0,
            this.transformCanvas.ty = 0);
        this.transformCanvas.props = [this.transformCanvas.sx, 0, 0, 0, 0, this.transformCanvas.sy, 0, 0, 0, 0, 1, 0, this.transformCanvas.tx, this.transformCanvas.ty, 0, 1],
        this.ctxTransform(this.transformCanvas.props),
        this.canvasContext.beginPath(),
        this.canvasContext.rect(0, 0, this.transformCanvas.w, this.transformCanvas.h),
        this.canvasContext.closePath(),
        this.canvasContext.clip(),
        this.renderFrame(this.renderedFrame, !0)
    }
    ,
    CanvasRendererBase.prototype.destroy = function() {
        var t;
        for (this.renderConfig.clearCanvas && this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""),
        t = (this.layers ? this.layers.length : 0) - 1; t >= 0; t -= 1)
            this.elements[t] && this.elements[t].destroy();
        this.elements.length = 0,
        this.globalData.canvasContext = null,
        this.animationItem.container = null,
        this.destroyed = !0
    }
    ,
    CanvasRendererBase.prototype.renderFrame = function(t, e) {
        if ((this.renderedFrame !== t || !0 !== this.renderConfig.clearCanvas || e) && !this.destroyed && -1 !== t) {
            var r;
            this.renderedFrame = t,
            this.globalData.frameNum = t - this.animationItem._isFirstFrame,
            this.globalData.frameId += 1,
            this.globalData._mdf = !this.renderConfig.clearCanvas || e,
            this.globalData.projectInterface.currentFrame = t;
            var i = this.layers.length;
            for (this.completeLayers || this.checkLayers(t),
            r = 0; r < i; r += 1)
                (this.completeLayers || this.elements[r]) && this.elements[r].prepareFrame(t - this.layers[r].st);
            if (this.globalData._mdf) {
                for (!0 === this.renderConfig.clearCanvas ? this.canvasContext.clearRect(0, 0, this.transformCanvas.w, this.transformCanvas.h) : this.save(),
                r = i - 1; r >= 0; r -= 1)
                    (this.completeLayers || this.elements[r]) && this.elements[r].renderFrame();
                !0 !== this.renderConfig.clearCanvas && this.restore()
            }
        }
    }
    ,
    CanvasRendererBase.prototype.buildItem = function(t) {
        var e = this.elements;
        if (!e[t] && 99 !== this.layers[t].ty) {
            var r = this.createItem(this.layers[t], this, this.globalData);
            e[t] = r,
            r.initExpressions()
        }
    }
    ,
    CanvasRendererBase.prototype.checkPendingElements = function() {
        for (; this.pendingElements.length; )
            this.pendingElements.pop().checkParenting()
    }
    ,
    CanvasRendererBase.prototype.hide = function() {
        this.animationItem.container.style.display = "none"
    }
    ,
    CanvasRendererBase.prototype.show = function() {
        this.animationItem.container.style.display = "block"
    }
    ,
    extendPrototype([CanvasRendererBase, ICompElement, CVBaseElement], CVCompElement),
    CVCompElement.prototype.renderInnerContent = function() {
        var t, e = this.canvasContext;
        for (e.beginPath(),
        e.moveTo(0, 0),
        e.lineTo(this.data.w, 0),
        e.lineTo(this.data.w, this.data.h),
        e.lineTo(0, this.data.h),
        e.lineTo(0, 0),
        e.clip(),
        t = this.layers.length - 1; t >= 0; t -= 1)
            (this.completeLayers || this.elements[t]) && this.elements[t].renderFrame()
    }
    ,
    CVCompElement.prototype.destroy = function() {
        var t;
        for (t = this.layers.length - 1; t >= 0; t -= 1)
            this.elements[t] && this.elements[t].destroy();
        this.layers = null,
        this.elements = null
    }
    ,
    CVCompElement.prototype.createComp = function(t) {
        return new CVCompElement(t,this.globalData,this)
    }
    ,
    extendPrototype([CanvasRendererBase], CanvasRenderer),
    CanvasRenderer.prototype.createComp = function(t) {
        return new CVCompElement(t,this.globalData,this)
    }
    ,
    HBaseElement.prototype = {
        checkBlendMode: function() {},
        initRendererElement: function() {
            this.baseElement = createTag(this.data.tg || "div"),
            this.data.hasMask ? (this.svgElement = createNS("svg"),
            this.layerElement = createNS("g"),
            this.maskedElement = this.layerElement,
            this.svgElement.appendChild(this.layerElement),
            this.baseElement.appendChild(this.svgElement)) : this.layerElement = this.baseElement,
            styleDiv(this.baseElement)
        },
        createContainerElements: function() {
            this.renderableEffectsManager = new CVEffects(this),
            this.transformedElement = this.baseElement,
            this.maskedElement = this.layerElement,
            this.data.ln && this.layerElement.setAttribute("id", this.data.ln),
            this.data.cl && this.layerElement.setAttribute("class", this.data.cl),
            0 !== this.data.bm && this.setBlendMode()
        },
        renderElement: function() {
            var t = this.transformedElement ? this.transformedElement.style : {};
            if (this.finalTransform._matMdf) {
                var e = this.finalTransform.mat.toCSS();
                t.transform = e,
                t.webkitTransform = e
            }
            this.finalTransform._opMdf && (t.opacity = this.finalTransform.mProp.o.v)
        },
        renderFrame: function() {
            this.data.hd || this.hidden || (this.renderTransform(),
            this.renderRenderable(),
            this.renderElement(),
            this.renderInnerContent(),
            this._isFirstFrame && (this._isFirstFrame = !1))
        },
        destroy: function() {
            this.layerElement = null,
            this.transformedElement = null,
            this.matteElement && (this.matteElement = null),
            this.maskManager && (this.maskManager.destroy(),
            this.maskManager = null)
        },
        createRenderableComponents: function() {
            this.maskManager = new MaskElement(this.data,this,this.globalData)
        },
        addEffects: function() {},
        setMatte: function() {}
    },
    HBaseElement.prototype.getBaseElement = SVGBaseElement.prototype.getBaseElement,
    HBaseElement.prototype.destroyBaseElement = HBaseElement.prototype.destroy,
    HBaseElement.prototype.buildElementParenting = BaseRenderer.prototype.buildElementParenting,
    extendPrototype([BaseElement, TransformElement, HBaseElement, HierarchyElement, FrameElement, RenderableDOMElement], HSolidElement),
    HSolidElement.prototype.createContent = function() {
        var t;
        this.data.hasMask ? ((t = createNS("rect")).setAttribute("width", this.data.sw),
        t.setAttribute("height", this.data.sh),
        t.setAttribute("fill", this.data.sc),
        this.svgElement.setAttribute("width", this.data.sw),
        this.svgElement.setAttribute("height", this.data.sh)) : ((t = createTag("div")).style.width = this.data.sw + "px",
        t.style.height = this.data.sh + "px",
        t.style.backgroundColor = this.data.sc),
        this.layerElement.appendChild(t)
    }
    ,
    extendPrototype([BaseElement, TransformElement, HSolidElement, SVGShapeElement, HBaseElement, HierarchyElement, FrameElement, RenderableElement], HShapeElement),
    HShapeElement.prototype._renderShapeFrame = HShapeElement.prototype.renderInnerContent,
    HShapeElement.prototype.createContent = function() {
        var t;
        if (this.baseElement.style.fontSize = 0,
        this.data.hasMask)
            this.layerElement.appendChild(this.shapesContainer),
            t = this.svgElement;
        else {
            t = createNS("svg");
            var e = this.comp.data ? this.comp.data : this.globalData.compSize;
            t.setAttribute("width", e.w),
            t.setAttribute("height", e.h),
            t.appendChild(this.shapesContainer),
            this.layerElement.appendChild(t)
        }
        this.searchShapes(this.shapesData, this.itemsData, this.prevViewData, this.shapesContainer, 0, [], !0),
        this.filterUniqueShapes(),
        this.shapeCont = t
    }
    ,
    HShapeElement.prototype.getTransformedPoint = function(t, e) {
        var r, i = t.length;
        for (r = 0; r < i; r += 1)
            e = t[r].mProps.v.applyToPointArray(e[0], e[1], 0);
        return e
    }
    ,
    HShapeElement.prototype.calculateShapeBoundingBox = function(t, e) {
        var r, i, n, s, a, o = t.sh.v, l = t.transformers, h = o._length;
        if (!(h <= 1)) {
            for (r = 0; r < h - 1; r += 1)
                i = this.getTransformedPoint(l, o.v[r]),
                n = this.getTransformedPoint(l, o.o[r]),
                s = this.getTransformedPoint(l, o.i[r + 1]),
                a = this.getTransformedPoint(l, o.v[r + 1]),
                this.checkBounds(i, n, s, a, e);
            o.c && (i = this.getTransformedPoint(l, o.v[r]),
            n = this.getTransformedPoint(l, o.o[r]),
            s = this.getTransformedPoint(l, o.i[0]),
            a = this.getTransformedPoint(l, o.v[0]),
            this.checkBounds(i, n, s, a, e))
        }
    }
    ,
    HShapeElement.prototype.checkBounds = function(t, e, r, i, n) {
        this.getBoundsOfCurve(t, e, r, i);
        var s = this.shapeBoundingBox;
        n.x = bmMin(s.left, n.x),
        n.xMax = bmMax(s.right, n.xMax),
        n.y = bmMin(s.top, n.y),
        n.yMax = bmMax(s.bottom, n.yMax)
    }
    ,
    HShapeElement.prototype.shapeBoundingBox = {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
    },
    HShapeElement.prototype.tempBoundingBox = {
        x: 0,
        xMax: 0,
        y: 0,
        yMax: 0,
        width: 0,
        height: 0
    },
    HShapeElement.prototype.getBoundsOfCurve = function(t, e, r, i) {
        for (var n, s, a, o, l, h, p, c = [[t[0], i[0]], [t[1], i[1]]], f = 0; f < 2; ++f)
            s = 6 * t[f] - 12 * e[f] + 6 * r[f],
            n = -3 * t[f] + 9 * e[f] - 9 * r[f] + 3 * i[f],
            a = 3 * e[f] - 3 * t[f],
            s |= 0,
            a |= 0,
            0 == (n |= 0) && 0 === s || (0 === n ? (o = -a / s) > 0 && o < 1 && c[f].push(this.calculateF(o, t, e, r, i, f)) : (l = s * s - 4 * a * n) >= 0 && ((h = (-s + bmSqrt(l)) / (2 * n)) > 0 && h < 1 && c[f].push(this.calculateF(h, t, e, r, i, f)),
            (p = (-s - bmSqrt(l)) / (2 * n)) > 0 && p < 1 && c[f].push(this.calculateF(p, t, e, r, i, f))));
        this.shapeBoundingBox.left = bmMin.apply(null, c[0]),
        this.shapeBoundingBox.top = bmMin.apply(null, c[1]),
        this.shapeBoundingBox.right = bmMax.apply(null, c[0]),
        this.shapeBoundingBox.bottom = bmMax.apply(null, c[1])
    }
    ,
    HShapeElement.prototype.calculateF = function(t, e, r, i, n, s) {
        return bmPow(1 - t, 3) * e[s] + 3 * bmPow(1 - t, 2) * t * r[s] + 3 * (1 - t) * bmPow(t, 2) * i[s] + bmPow(t, 3) * n[s]
    }
    ,
    HShapeElement.prototype.calculateBoundingBox = function(t, e) {
        var r, i = t.length;
        for (r = 0; r < i; r += 1)
            t[r] && t[r].sh ? this.calculateShapeBoundingBox(t[r], e) : t[r] && t[r].it ? this.calculateBoundingBox(t[r].it, e) : t[r] && t[r].style && t[r].w && this.expandStrokeBoundingBox(t[r].w, e)
    }
    ,
    HShapeElement.prototype.expandStrokeBoundingBox = function(t, e) {
        var r = 0;
        if (t.keyframes) {
            for (var i = 0; i < t.keyframes.length; i += 1) {
                var n = t.keyframes[i].s;
                n > r && (r = n)
            }
            r *= t.mult
        } else
            r = t.v * t.mult;
        e.x -= r,
        e.xMax += r,
        e.y -= r,
        e.yMax += r
    }
    ,
    HShapeElement.prototype.currentBoxContains = function(t) {
        return this.currentBBox.x <= t.x && this.currentBBox.y <= t.y && this.currentBBox.width + this.currentBBox.x >= t.x + t.width && this.currentBBox.height + this.currentBBox.y >= t.y + t.height
    }
    ,
    HShapeElement.prototype.renderInnerContent = function() {
        if (this._renderShapeFrame(),
        !this.hidden && (this._isFirstFrame || this._mdf)) {
            var t = this.tempBoundingBox
              , e = 999999;
            if (t.x = e,
            t.xMax = -e,
            t.y = e,
            t.yMax = -e,
            this.calculateBoundingBox(this.itemsData, t),
            t.width = t.xMax < t.x ? 0 : t.xMax - t.x,
            t.height = t.yMax < t.y ? 0 : t.yMax - t.y,
            this.currentBoxContains(t))
                return;
            var r = !1;
            if (this.currentBBox.w !== t.width && (this.currentBBox.w = t.width,
            this.shapeCont.setAttribute("width", t.width),
            r = !0),
            this.currentBBox.h !== t.height && (this.currentBBox.h = t.height,
            this.shapeCont.setAttribute("height", t.height),
            r = !0),
            r || this.currentBBox.x !== t.x || this.currentBBox.y !== t.y) {
                this.currentBBox.w = t.width,
                this.currentBBox.h = t.height,
                this.currentBBox.x = t.x,
                this.currentBBox.y = t.y,
                this.shapeCont.setAttribute("viewBox", this.currentBBox.x + " " + this.currentBBox.y + " " + this.currentBBox.w + " " + this.currentBBox.h);
                var i = this.shapeCont.style
                  , n = "translate(" + this.currentBBox.x + "px," + this.currentBBox.y + "px)";
                i.transform = n,
                i.webkitTransform = n
            }
        }
    }
    ,
    extendPrototype([BaseElement, TransformElement, HBaseElement, HierarchyElement, FrameElement, RenderableDOMElement, ITextElement], HTextElement),
    HTextElement.prototype.createContent = function() {
        if (this.isMasked = this.checkMasks(),
        this.isMasked) {
            this.renderType = "svg",
            this.compW = this.comp.data.w,
            this.compH = this.comp.data.h,
            this.svgElement.setAttribute("width", this.compW),
            this.svgElement.setAttribute("height", this.compH);
            var t = createNS("g");
            this.maskedElement.appendChild(t),
            this.innerElem = t
        } else
            this.renderType = "html",
            this.innerElem = this.layerElement;
        this.checkParenting()
    }
    ,
    HTextElement.prototype.buildNewText = function() {
        var t = this.textProperty.currentData;
        this.renderedLetters = createSizedArray(t.l ? t.l.length : 0);
        var e = this.innerElem.style
          , r = t.fc ? this.buildColor(t.fc) : "rgba(0,0,0,0)";
        e.fill = r,
        e.color = r,
        t.sc && (e.stroke = this.buildColor(t.sc),
        e.strokeWidth = t.sw + "px");
        var i, n, s = this.globalData.fontManager.getFontByName(t.f);
        if (!this.globalData.fontManager.chars)
            if (e.fontSize = t.finalSize + "px",
            e.lineHeight = t.finalSize + "px",
            s.fClass)
                this.innerElem.className = s.fClass;
            else {
                e.fontFamily = s.fFamily;
                var a = t.fWeight
                  , o = t.fStyle;
                e.fontStyle = o,
                e.fontWeight = a
            }
        var l, h, p, c = t.l;
        n = c.length;
        var f, u = this.mHelper, d = "", m = 0;
        for (i = 0; i < n; i += 1) {
            if (this.globalData.fontManager.chars ? (this.textPaths[m] ? l = this.textPaths[m] : ((l = createNS("path")).setAttribute("stroke-linecap", lineCapEnum[1]),
            l.setAttribute("stroke-linejoin", lineJoinEnum[2]),
            l.setAttribute("stroke-miterlimit", "4")),
            this.isMasked || (this.textSpans[m] ? p = (h = this.textSpans[m]).children[0] : ((h = createTag("div")).style.lineHeight = 0,
            (p = createNS("svg")).appendChild(l),
            styleDiv(h)))) : this.isMasked ? l = this.textPaths[m] ? this.textPaths[m] : createNS("text") : this.textSpans[m] ? (h = this.textSpans[m],
            l = this.textPaths[m]) : (styleDiv(h = createTag("span")),
            styleDiv(l = createTag("span")),
            h.appendChild(l)),
            this.globalData.fontManager.chars) {
                var g, y = this.globalData.fontManager.getCharData(t.finalText[i], s.fStyle, this.globalData.fontManager.getFontByName(t.f).fFamily);
                if (g = y ? y.data : null,
                u.reset(),
                g && g.shapes && g.shapes.length && (f = g.shapes[0].it,
                u.scale(t.finalSize / 100, t.finalSize / 100),
                d = this.createPathShape(u, f),
                l.setAttribute("d", d)),
                this.isMasked)
                    this.innerElem.appendChild(l);
                else {
                    if (this.innerElem.appendChild(h),
                    g && g.shapes) {
                        document.body.appendChild(p);
                        var v = p.getBBox();
                        p.setAttribute("width", v.width + 2),
                        p.setAttribute("height", v.height + 2),
                        p.setAttribute("viewBox", v.x - 1 + " " + (v.y - 1) + " " + (v.width + 2) + " " + (v.height + 2));
                        var b = p.style
                          , x = "translate(" + (v.x - 1) + "px," + (v.y - 1) + "px)";
                        b.transform = x,
                        b.webkitTransform = x,
                        c[i].yOffset = v.y - 1
                    } else
                        p.setAttribute("width", 1),
                        p.setAttribute("height", 1);
                    h.appendChild(p)
                }
            } else if (l.textContent = c[i].val,
            l.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve"),
            this.isMasked)
                this.innerElem.appendChild(l);
            else {
                this.innerElem.appendChild(h);
                var S = l.style
                  , P = "translate3d(0," + -t.finalSize / 1.2 + "px,0)";
                S.transform = P,
                S.webkitTransform = P
            }
            this.isMasked ? this.textSpans[m] = l : this.textSpans[m] = h,
            this.textSpans[m].style.display = "block",
            this.textPaths[m] = l,
            m += 1
        }
        for (; m < this.textSpans.length; )
            this.textSpans[m].style.display = "none",
            m += 1
    }
    ,
    HTextElement.prototype.renderInnerContent = function() {
        var t;
        if (this.data.singleShape) {
            if (!this._isFirstFrame && !this.lettersChangedFlag)
                return;
            if (this.isMasked && this.finalTransform._matMdf) {
                this.svgElement.setAttribute("viewBox", -this.finalTransform.mProp.p.v[0] + " " + -this.finalTransform.mProp.p.v[1] + " " + this.compW + " " + this.compH),
                t = this.svgElement.style;
                var e = "translate(" + -this.finalTransform.mProp.p.v[0] + "px," + -this.finalTransform.mProp.p.v[1] + "px)";
                t.transform = e,
                t.webkitTransform = e
            }
        }
        if (this.textAnimator.getMeasures(this.textProperty.currentData, this.lettersChangedFlag),
        this.lettersChangedFlag || this.textAnimator.lettersChangedFlag) {
            var r, i, n, s, a, o = 0, l = this.textAnimator.renderedLetters, h = this.textProperty.currentData.l;
            for (i = h.length,
            r = 0; r < i; r += 1)
                h[r].n ? o += 1 : (s = this.textSpans[r],
                a = this.textPaths[r],
                n = l[o],
                o += 1,
                n._mdf.m && (this.isMasked ? s.setAttribute("transform", n.m) : (s.style.webkitTransform = n.m,
                s.style.transform = n.m)),
                s.style.opacity = n.o,
                n.sw && n._mdf.sw && a.setAttribute("stroke-width", n.sw),
                n.sc && n._mdf.sc && a.setAttribute("stroke", n.sc),
                n.fc && n._mdf.fc && (a.setAttribute("fill", n.fc),
                a.style.color = n.fc));
            if (this.innerElem.getBBox && !this.hidden && (this._isFirstFrame || this._mdf)) {
                var p = this.innerElem.getBBox();
                if (this.currentBBox.w !== p.width && (this.currentBBox.w = p.width,
                this.svgElement.setAttribute("width", p.width)),
                this.currentBBox.h !== p.height && (this.currentBBox.h = p.height,
                this.svgElement.setAttribute("height", p.height)),
                this.currentBBox.w !== p.width + 2 || this.currentBBox.h !== p.height + 2 || this.currentBBox.x !== p.x - 1 || this.currentBBox.y !== p.y - 1) {
                    this.currentBBox.w = p.width + 2,
                    this.currentBBox.h = p.height + 2,
                    this.currentBBox.x = p.x - 1,
                    this.currentBBox.y = p.y - 1,
                    this.svgElement.setAttribute("viewBox", this.currentBBox.x + " " + this.currentBBox.y + " " + this.currentBBox.w + " " + this.currentBBox.h),
                    t = this.svgElement.style;
                    var c = "translate(" + this.currentBBox.x + "px," + this.currentBBox.y + "px)";
                    t.transform = c,
                    t.webkitTransform = c
                }
            }
        }
    }
    ,
    extendPrototype([BaseElement, FrameElement, HierarchyElement], HCameraElement),
    HCameraElement.prototype.setup = function() {
        var t, e, r, i, n = this.comp.threeDElements.length;
        for (t = 0; t < n; t += 1)
            if ("3d" === (e = this.comp.threeDElements[t]).type) {
                r = e.perspectiveElem.style,
                i = e.container.style;
                var s = this.pe.v + "px"
                  , a = "0px 0px 0px"
                  , o = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";
                r.perspective = s,
                r.webkitPerspective = s,
                i.transformOrigin = a,
                i.mozTransformOrigin = a,
                i.webkitTransformOrigin = a,
                r.transform = o,
                r.webkitTransform = o
            }
    }
    ,
    HCameraElement.prototype.createElements = function() {}
    ,
    HCameraElement.prototype.hide = function() {}
    ,
    HCameraElement.prototype.renderFrame = function() {
        var t, e, r = this._isFirstFrame;
        if (this.hierarchy)
            for (e = this.hierarchy.length,
            t = 0; t < e; t += 1)
                r = this.hierarchy[t].finalTransform.mProp._mdf || r;
        if (r || this.pe._mdf || this.p && this.p._mdf || this.px && (this.px._mdf || this.py._mdf || this.pz._mdf) || this.rx._mdf || this.ry._mdf || this.rz._mdf || this.or._mdf || this.a && this.a._mdf) {
            if (this.mat.reset(),
            this.hierarchy)
                for (t = e = this.hierarchy.length - 1; t >= 0; t -= 1) {
                    var i = this.hierarchy[t].finalTransform.mProp;
                    this.mat.translate(-i.p.v[0], -i.p.v[1], i.p.v[2]),
                    this.mat.rotateX(-i.or.v[0]).rotateY(-i.or.v[1]).rotateZ(i.or.v[2]),
                    this.mat.rotateX(-i.rx.v).rotateY(-i.ry.v).rotateZ(i.rz.v),
                    this.mat.scale(1 / i.s.v[0], 1 / i.s.v[1], 1 / i.s.v[2]),
                    this.mat.translate(i.a.v[0], i.a.v[1], i.a.v[2])
                }
            if (this.p ? this.mat.translate(-this.p.v[0], -this.p.v[1], this.p.v[2]) : this.mat.translate(-this.px.v, -this.py.v, this.pz.v),
            this.a) {
                var n;
                n = this.p ? [this.p.v[0] - this.a.v[0], this.p.v[1] - this.a.v[1], this.p.v[2] - this.a.v[2]] : [this.px.v - this.a.v[0], this.py.v - this.a.v[1], this.pz.v - this.a.v[2]];
                var s = Math.sqrt(Math.pow(n[0], 2) + Math.pow(n[1], 2) + Math.pow(n[2], 2))
                  , a = [n[0] / s, n[1] / s, n[2] / s]
                  , o = Math.sqrt(a[2] * a[2] + a[0] * a[0])
                  , l = Math.atan2(a[1], o)
                  , h = Math.atan2(a[0], -a[2]);
                this.mat.rotateY(h).rotateX(-l)
            }
            this.mat.rotateX(-this.rx.v).rotateY(-this.ry.v).rotateZ(this.rz.v),
            this.mat.rotateX(-this.or.v[0]).rotateY(-this.or.v[1]).rotateZ(this.or.v[2]),
            this.mat.translate(this.globalData.compSize.w / 2, this.globalData.compSize.h / 2, 0),
            this.mat.translate(0, 0, this.pe.v);
            var p = !this._prevMat.equals(this.mat);
            if ((p || this.pe._mdf) && this.comp.threeDElements) {
                var c, f, u;
                for (e = this.comp.threeDElements.length,
                t = 0; t < e; t += 1)
                    if ("3d" === (c = this.comp.threeDElements[t]).type) {
                        if (p) {
                            var d = this.mat.toCSS();
                            (u = c.container.style).transform = d,
                            u.webkitTransform = d
                        }
                        this.pe._mdf && ((f = c.perspectiveElem.style).perspective = this.pe.v + "px",
                        f.webkitPerspective = this.pe.v + "px")
                    }
                this.mat.clone(this._prevMat)
            }
        }
        this._isFirstFrame = !1
    }
    ,
    HCameraElement.prototype.prepareFrame = function(t) {
        this.prepareProperties(t, !0)
    }
    ,
    HCameraElement.prototype.destroy = function() {}
    ,
    HCameraElement.prototype.getBaseElement = function() {
        return null
    }
    ,
    extendPrototype([BaseElement, TransformElement, HBaseElement, HSolidElement, HierarchyElement, FrameElement, RenderableElement], HImageElement),
    HImageElement.prototype.createContent = function() {
        var t = this.globalData.getAssetsPath(this.assetData)
          , e = new Image;
        this.data.hasMask ? (this.imageElem = createNS("image"),
        this.imageElem.setAttribute("width", this.assetData.w + "px"),
        this.imageElem.setAttribute("height", this.assetData.h + "px"),
        this.imageElem.setAttributeNS("http://www.w3.org/1999/xlink", "href", t),
        this.layerElement.appendChild(this.imageElem),
        this.baseElement.setAttribute("width", this.assetData.w),
        this.baseElement.setAttribute("height", this.assetData.h)) : this.layerElement.appendChild(e),
        e.crossOrigin = "anonymous",
        e.src = t,
        this.data.ln && this.baseElement.setAttribute("id", this.data.ln)
    }
    ,
    extendPrototype([BaseRenderer], HybridRendererBase),
    HybridRendererBase.prototype.buildItem = SVGRenderer.prototype.buildItem,
    HybridRendererBase.prototype.checkPendingElements = function() {
        for (; this.pendingElements.length; )
            this.pendingElements.pop().checkParenting()
    }
    ,
    HybridRendererBase.prototype.appendElementInPos = function(t, e) {
        var r = t.getBaseElement();
        if (r) {
            var i = this.layers[e];
            if (i.ddd && this.supports3d)
                this.addTo3dContainer(r, e);
            else if (this.threeDElements)
                this.addTo3dContainer(r, e);
            else {
                for (var n, s, a = 0; a < e; )
                    this.elements[a] && !0 !== this.elements[a] && this.elements[a].getBaseElement && (s = this.elements[a],
                    n = (this.layers[a].ddd ? this.getThreeDContainerByPos(a) : s.getBaseElement()) || n),
                    a += 1;
                n ? i.ddd && this.supports3d || this.layerElement.insertBefore(r, n) : i.ddd && this.supports3d || this.layerElement.appendChild(r)
            }
        }
    }
    ,
    HybridRendererBase.prototype.createShape = function(t) {
        return this.supports3d ? new HShapeElement(t,this.globalData,this) : new SVGShapeElement(t,this.globalData,this)
    }
    ,
    HybridRendererBase.prototype.createText = function(t) {
        return this.supports3d ? new HTextElement(t,this.globalData,this) : new SVGTextLottieElement(t,this.globalData,this)
    }
    ,
    HybridRendererBase.prototype.createCamera = function(t) {
        return this.camera = new HCameraElement(t,this.globalData,this),
        this.camera
    }
    ,
    HybridRendererBase.prototype.createImage = function(t) {
        return this.supports3d ? new HImageElement(t,this.globalData,this) : new IImageElement(t,this.globalData,this)
    }
    ,
    HybridRendererBase.prototype.createSolid = function(t) {
        return this.supports3d ? new HSolidElement(t,this.globalData,this) : new ISolidElement(t,this.globalData,this)
    }
    ,
    HybridRendererBase.prototype.createNull = SVGRenderer.prototype.createNull,
    HybridRendererBase.prototype.getThreeDContainerByPos = function(t) {
        for (var e = 0, r = this.threeDElements.length; e < r; ) {
            if (this.threeDElements[e].startPos <= t && this.threeDElements[e].endPos >= t)
                return this.threeDElements[e].perspectiveElem;
            e += 1
        }
        return null
    }
    ,
    HybridRendererBase.prototype.createThreeDContainer = function(t, e) {
        var r, i, n = createTag("div");
        styleDiv(n);
        var s = createTag("div");
        if (styleDiv(s),
        "3d" === e) {
            (r = n.style).width = this.globalData.compSize.w + "px",
            r.height = this.globalData.compSize.h + "px";
            var a = "50% 50%";
            r.webkitTransformOrigin = a,
            r.mozTransformOrigin = a,
            r.transformOrigin = a;
            var o = "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)";
            (i = s.style).transform = o,
            i.webkitTransform = o
        }
        n.appendChild(s);
        var l = {
            container: s,
            perspectiveElem: n,
            startPos: t,
            endPos: t,
            type: e
        };
        return this.threeDElements.push(l),
        l
    }
    ,
    HybridRendererBase.prototype.build3dContainers = function() {
        var t, e, r = this.layers.length, i = "";
        for (t = 0; t < r; t += 1)
            this.layers[t].ddd && 3 !== this.layers[t].ty ? ("3d" !== i && (i = "3d",
            e = this.createThreeDContainer(t, "3d")),
            e.endPos = Math.max(e.endPos, t)) : ("2d" !== i && (i = "2d",
            e = this.createThreeDContainer(t, "2d")),
            e.endPos = Math.max(e.endPos, t));
        for (t = (r = this.threeDElements.length) - 1; t >= 0; t -= 1)
            this.resizerElem.appendChild(this.threeDElements[t].perspectiveElem)
    }
    ,
    HybridRendererBase.prototype.addTo3dContainer = function(t, e) {
        for (var r = 0, i = this.threeDElements.length; r < i; ) {
            if (e <= this.threeDElements[r].endPos) {
                for (var n, s = this.threeDElements[r].startPos; s < e; )
                    this.elements[s] && this.elements[s].getBaseElement && (n = this.elements[s].getBaseElement()),
                    s += 1;
                n ? this.threeDElements[r].container.insertBefore(t, n) : this.threeDElements[r].container.appendChild(t);
                break
            }
            r += 1
        }
    }
    ,
    HybridRendererBase.prototype.configAnimation = function(t) {
        var e = createTag("div")
          , r = this.animationItem.wrapper
          , i = e.style;
        i.width = t.w + "px",
        i.height = t.h + "px",
        this.resizerElem = e,
        styleDiv(e),
        i.transformStyle = "flat",
        i.mozTransformStyle = "flat",
        i.webkitTransformStyle = "flat",
        this.renderConfig.className && e.setAttribute("class", this.renderConfig.className),
        r.appendChild(e),
        i.overflow = "hidden";
        var n = createNS("svg");
        n.setAttribute("width", "1"),
        n.setAttribute("height", "1"),
        styleDiv(n),
        this.resizerElem.appendChild(n);
        var s = createNS("defs");
        n.appendChild(s),
        this.data = t,
        this.setupGlobalData(t, n),
        this.globalData.defs = s,
        this.layers = t.layers,
        this.layerElement = this.resizerElem,
        this.build3dContainers(),
        this.updateContainerSize()
    }
    ,
    HybridRendererBase.prototype.destroy = function() {
        var t;
        this.animationItem.wrapper && (this.animationItem.wrapper.innerText = ""),
        this.animationItem.container = null,
        this.globalData.defs = null;
        var e = this.layers ? this.layers.length : 0;
        for (t = 0; t < e; t += 1)
            this.elements[t].destroy();
        this.elements.length = 0,
        this.destroyed = !0,
        this.animationItem = null
    }
    ,
    HybridRendererBase.prototype.updateContainerSize = function() {
        var t, e, r, i, n = this.animationItem.wrapper.offsetWidth, s = this.animationItem.wrapper.offsetHeight, a = n / s;
        this.globalData.compSize.w / this.globalData.compSize.h > a ? (t = n / this.globalData.compSize.w,
        e = n / this.globalData.compSize.w,
        r = 0,
        i = (s - this.globalData.compSize.h * (n / this.globalData.compSize.w)) / 2) : (t = s / this.globalData.compSize.h,
        e = s / this.globalData.compSize.h,
        r = (n - this.globalData.compSize.w * (s / this.globalData.compSize.h)) / 2,
        i = 0);
        var o = this.resizerElem.style;
        o.webkitTransform = "matrix3d(" + t + ",0,0,0,0," + e + ",0,0,0,0,1,0," + r + "," + i + ",0,1)",
        o.transform = o.webkitTransform
    }
    ,
    HybridRendererBase.prototype.renderFrame = SVGRenderer.prototype.renderFrame,
    HybridRendererBase.prototype.hide = function() {
        this.resizerElem.style.display = "none"
    }
    ,
    HybridRendererBase.prototype.show = function() {
        this.resizerElem.style.display = "block"
    }
    ,
    HybridRendererBase.prototype.initItems = function() {
        if (this.buildAllItems(),
        this.camera)
            this.camera.setup();
        else {
            var t, e = this.globalData.compSize.w, r = this.globalData.compSize.h, i = this.threeDElements.length;
            for (t = 0; t < i; t += 1) {
                var n = this.threeDElements[t].perspectiveElem.style;
                n.webkitPerspective = Math.sqrt(Math.pow(e, 2) + Math.pow(r, 2)) + "px",
                n.perspective = n.webkitPerspective
            }
        }
    }
    ,
    HybridRendererBase.prototype.searchExtraCompositions = function(t) {
        var e, r = t.length, i = createTag("div");
        for (e = 0; e < r; e += 1)
            if (t[e].xt) {
                var n = this.createComp(t[e], i, this.globalData.comp, null);
                n.initExpressions(),
                this.globalData.projectInterface.registerComposition(n)
            }
    }
    ,
    extendPrototype([HybridRendererBase, ICompElement, HBaseElement], HCompElement),
    HCompElement.prototype._createBaseContainerElements = HCompElement.prototype.createContainerElements,
    HCompElement.prototype.createContainerElements = function() {
        this._createBaseContainerElements(),
        this.data.hasMask ? (this.svgElement.setAttribute("width", this.data.w),
        this.svgElement.setAttribute("height", this.data.h),
        this.transformedElement = this.baseElement) : this.transformedElement = this.layerElement
    }
    ,
    HCompElement.prototype.addTo3dContainer = function(t, e) {
        for (var r, i = 0; i < e; )
            this.elements[i] && this.elements[i].getBaseElement && (r = this.elements[i].getBaseElement()),
            i += 1;
        r ? this.layerElement.insertBefore(t, r) : this.layerElement.appendChild(t)
    }
    ,
    HCompElement.prototype.createComp = function(t) {
        return this.supports3d ? new HCompElement(t,this.globalData,this) : new SVGCompElement(t,this.globalData,this)
    }
    ,
    extendPrototype([HybridRendererBase], HybridRenderer),
    HybridRenderer.prototype.createComp = function(t) {
        return this.supports3d ? new HCompElement(t,this.globalData,this) : new SVGCompElement(t,this.globalData,this)
    }
    ;
    var CompExpressionInterface = function(t) {
        function e(e) {
            for (var r = 0, i = t.layers.length; r < i; ) {
                if (t.layers[r].nm === e || t.layers[r].ind === e)
                    return t.elements[r].layerInterface;
                r += 1
            }
            return null
        }
        return Object.defineProperty(e, "_name", {
            value: t.data.nm
        }),
        e.layer = e,
        e.pixelAspect = 1,
        e.height = t.data.h || t.globalData.compSize.h,
        e.width = t.data.w || t.globalData.compSize.w,
        e.pixelAspect = 1,
        e.frameDuration = 1 / t.globalData.frameRate,
        e.displayStartTime = 0,
        e.numLayers = t.layers.length,
        e
    }, Expressions = function() {
        var t = {
            initExpressions: function(t) {
                var e = 0
                  , r = [];
                t.renderer.compInterface = CompExpressionInterface(t.renderer),
                t.renderer.globalData.projectInterface.registerComposition(t.renderer),
                t.renderer.globalData.pushExpression = function() {
                    e += 1
                }
                ,
                t.renderer.globalData.popExpression = function() {
                    0 == (e -= 1) && function() {
                        var t, e = r.length;
                        for (t = 0; t < e; t += 1)
                            r[t].release();
                        r.length = 0
                    }()
                }
                ,
                t.renderer.globalData.registerExpressionProperty = function(t) {
                    -1 === r.indexOf(t) && r.push(t)
                }
            }
        };
        return t
    }(), MaskManagerInterface = function() {
        function t(t, e) {
            this._mask = t,
            this._data = e
        }
        return Object.defineProperty(t.prototype, "maskPath", {
            get: function() {
                return this._mask.prop.k && this._mask.prop.getValue(),
                this._mask.prop
            }
        }),
        Object.defineProperty(t.prototype, "maskOpacity", {
            get: function() {
                return this._mask.op.k && this._mask.op.getValue(),
                100 * this._mask.op.v
            }
        }),
        function(e) {
            var r, i = createSizedArray(e.viewData.length), n = e.viewData.length;
            for (r = 0; r < n; r += 1)
                i[r] = new t(e.viewData[r],e.masksProperties[r]);
            return function(t) {
                for (r = 0; r < n; ) {
                    if (e.masksProperties[r].nm === t)
                        return i[r];
                    r += 1
                }
                return null
            }
        }
    }(), ExpressionPropertyInterface = function() {
        function t(t, e, r) {
            Object.defineProperty(t, "velocity", {
                get: function() {
                    return e.getVelocityAtTime(e.comp.currentFrame)
                }
            }),
            t.numKeys = e.keyframes ? e.keyframes.length : 0,
            t.key = function(i) {
                if (!t.numKeys)
                    return 0;
                var n = "";
                n = "s"in e.keyframes[i - 1] ? e.keyframes[i - 1].s : "e"in e.keyframes[i - 2] ? e.keyframes[i - 2].e : e.keyframes[i - 2].s;
                var s = "unidimensional" === r ? new Number(n) : Object.assign({}, n);
                return s.time = e.keyframes[i - 1].t / e.elem.comp.globalData.frameRate,
                s.value = "unidimensional" === r ? n[0] : n,
                s
            }
            ,
            t.valueAtTime = e.getValueAtTime,
            t.speedAtTime = e.getSpeedAtTime,
            t.velocityAtTime = e.getVelocityAtTime,
            t.propertyGroup = e.propertyGroup
        }
        function e() {
            return r
        }
        var r = {
            pv: 0,
            v: 0,
            mult: 1
        }
          , i = {
            pv: [0, 0, 0],
            v: [0, 0, 0],
            mult: 1
        };
        return function(n) {
            return n ? "unidimensional" === n.propType ? function(e) {
                e && "pv"in e || (e = r);
                var i = 1 / e.mult
                  , n = e.pv * i
                  , s = new Number(n);
                return s.value = n,
                t(s, e, "unidimensional"),
                function() {
                    return e.k && e.getValue(),
                    n = e.v * i,
                    s.value !== n && ((s = new Number(n)).value = n,
                    t(s, e, "unidimensional")),
                    s
                }
            }(n) : function(e) {
                e && "pv"in e || (e = i);
                var r = 1 / e.mult
                  , n = e.data && e.data.l || e.pv.length
                  , s = createTypedArray("float32", n)
                  , a = createTypedArray("float32", n);
                return s.value = a,
                t(s, e, "multidimensional"),
                function() {
                    e.k && e.getValue();
                    for (var t = 0; t < n; t += 1)
                        a[t] = e.v[t] * r,
                        s[t] = a[t];
                    return s
                }
            }(n) : e
        }
    }(), TransformExpressionInterface = function(t) {
        function e(t) {
            switch (t) {
            case "scale":
            case "Scale":
            case "ADBE Scale":
            case 6:
                return e.scale;
            case "rotation":
            case "Rotation":
            case "ADBE Rotation":
            case "ADBE Rotate Z":
            case 10:
                return e.rotation;
            case "ADBE Rotate X":
                return e.xRotation;
            case "ADBE Rotate Y":
                return e.yRotation;
            case "position":
            case "Position":
            case "ADBE Position":
            case 2:
                return e.position;
            case "ADBE Position_0":
                return e.xPosition;
            case "ADBE Position_1":
                return e.yPosition;
            case "ADBE Position_2":
                return e.zPosition;
            case "anchorPoint":
            case "AnchorPoint":
            case "Anchor Point":
            case "ADBE AnchorPoint":
            case 1:
                return e.anchorPoint;
            case "opacity":
            case "Opacity":
            case 11:
                return e.opacity;
            default:
                return null
            }
        }
        var r, i, n, s;
        return Object.defineProperty(e, "rotation", {
            get: ExpressionPropertyInterface(t.r || t.rz)
        }),
        Object.defineProperty(e, "zRotation", {
            get: ExpressionPropertyInterface(t.rz || t.r)
        }),
        Object.defineProperty(e, "xRotation", {
            get: ExpressionPropertyInterface(t.rx)
        }),
        Object.defineProperty(e, "yRotation", {
            get: ExpressionPropertyInterface(t.ry)
        }),
        Object.defineProperty(e, "scale", {
            get: ExpressionPropertyInterface(t.s)
        }),
        t.p ? s = ExpressionPropertyInterface(t.p) : (r = ExpressionPropertyInterface(t.px),
        i = ExpressionPropertyInterface(t.py),
        t.pz && (n = ExpressionPropertyInterface(t.pz))),
        Object.defineProperty(e, "position", {
            get: function() {
                return t.p ? s() : [r(), i(), n ? n() : 0]
            }
        }),
        Object.defineProperty(e, "xPosition", {
            get: ExpressionPropertyInterface(t.px)
        }),
        Object.defineProperty(e, "yPosition", {
            get: ExpressionPropertyInterface(t.py)
        }),
        Object.defineProperty(e, "zPosition", {
            get: ExpressionPropertyInterface(t.pz)
        }),
        Object.defineProperty(e, "anchorPoint", {
            get: ExpressionPropertyInterface(t.a)
        }),
        Object.defineProperty(e, "opacity", {
            get: ExpressionPropertyInterface(t.o)
        }),
        Object.defineProperty(e, "skew", {
            get: ExpressionPropertyInterface(t.sk)
        }),
        Object.defineProperty(e, "skewAxis", {
            get: ExpressionPropertyInterface(t.sa)
        }),
        Object.defineProperty(e, "orientation", {
            get: ExpressionPropertyInterface(t.or)
        }),
        e
    }, LayerExpressionInterface = function() {
        function t(t) {
            var e = new Matrix;
            return void 0 !== t ? this._elem.finalTransform.mProp.getValueAtTime(t).clone(e) : this._elem.finalTransform.mProp.applyToMatrix(e),
            e
        }
        function e(t, e) {
            var r = this.getMatrix(e);
            return r.props[12] = 0,
            r.props[13] = 0,
            r.props[14] = 0,
            this.applyPoint(r, t)
        }
        function r(t, e) {
            var r = this.getMatrix(e);
            return this.applyPoint(r, t)
        }
        function i(t, e) {
            var r = this.getMatrix(e);
            return r.props[12] = 0,
            r.props[13] = 0,
            r.props[14] = 0,
            this.invertPoint(r, t)
        }
        function n(t, e) {
            var r = this.getMatrix(e);
            return this.invertPoint(r, t)
        }
        function s(t, e) {
            if (this._elem.hierarchy && this._elem.hierarchy.length) {
                var r, i = this._elem.hierarchy.length;
                for (r = 0; r < i; r += 1)
                    this._elem.hierarchy[r].finalTransform.mProp.applyToMatrix(t)
            }
            return t.applyToPointArray(e[0], e[1], e[2] || 0)
        }
        function a(t, e) {
            if (this._elem.hierarchy && this._elem.hierarchy.length) {
                var r, i = this._elem.hierarchy.length;
                for (r = 0; r < i; r += 1)
                    this._elem.hierarchy[r].finalTransform.mProp.applyToMatrix(t)
            }
            return t.inversePoint(e)
        }
        function o(t) {
            var e = new Matrix;
            if (e.reset(),
            this._elem.finalTransform.mProp.applyToMatrix(e),
            this._elem.hierarchy && this._elem.hierarchy.length) {
                var r, i = this._elem.hierarchy.length;
                for (r = 0; r < i; r += 1)
                    this._elem.hierarchy[r].finalTransform.mProp.applyToMatrix(e);
                return e.inversePoint(t)
            }
            return e.inversePoint(t)
        }
        function l() {
            return [1, 1, 1, 1]
        }
        return function(h) {
            function p(t) {
                switch (t) {
                case "ADBE Root Vectors Group":
                case "Contents":
                case 2:
                    return p.shapeInterface;
                case 1:
                case 6:
                case "Transform":
                case "transform":
                case "ADBE Transform Group":
                    return c;
                case 4:
                case "ADBE Effect Parade":
                case "effects":
                case "Effects":
                    return p.effect;
                case "ADBE Text Properties":
                    return p.textInterface;
                default:
                    return null
                }
            }
            var c;
            p.getMatrix = t,
            p.invertPoint = a,
            p.applyPoint = s,
            p.toWorld = r,
            p.toWorldVec = e,
            p.fromWorld = n,
            p.fromWorldVec = i,
            p.toComp = r,
            p.fromComp = o,
            p.sampleImage = l,
            p.sourceRectAtTime = h.sourceRectAtTime.bind(h),
            p._elem = h;
            var f = getDescriptor(c = TransformExpressionInterface(h.finalTransform.mProp), "anchorPoint");
            return Object.defineProperties(p, {
                hasParent: {
                    get: function() {
                        return h.hierarchy.length
                    }
                },
                parent: {
                    get: function() {
                        return h.hierarchy[0].layerInterface
                    }
                },
                rotation: getDescriptor(c, "rotation"),
                scale: getDescriptor(c, "scale"),
                position: getDescriptor(c, "position"),
                opacity: getDescriptor(c, "opacity"),
                anchorPoint: f,
                anchor_point: f,
                transform: {
                    get: function() {
                        return c
                    }
                },
                active: {
                    get: function() {
                        return h.isInRange
                    }
                }
            }),
            p.startTime = h.data.st,
            p.index = h.data.ind,
            p.source = h.data.refId,
            p.height = 0 === h.data.ty ? h.data.h : 100,
            p.width = 0 === h.data.ty ? h.data.w : 100,
            p.inPoint = h.data.ip / h.comp.globalData.frameRate,
            p.outPoint = h.data.op / h.comp.globalData.frameRate,
            p._name = h.data.nm,
            p.registerMaskInterface = function(t) {
                p.mask = new MaskManagerInterface(t,h)
            }
            ,
            p.registerEffectsInterface = function(t) {
                p.effect = t
            }
            ,
            p
        }
    }(), propertyGroupFactory = function(t, e) {
        return function(r) {
            return (r = void 0 === r ? 1 : r) <= 0 ? t : e(r - 1)
        }
    }, PropertyInterface = function(t, e) {
        var r = {
            _name: t
        };
        return function(t) {
            return (t = void 0 === t ? 1 : t) <= 0 ? r : e(t - 1)
        }
    }, EffectsExpressionInterface = function() {
        function t(r, i, n, s) {
            function a(t) {
                for (var e = r.ef, i = 0, n = e.length; i < n; ) {
                    if (t === e[i].nm || t === e[i].mn || t === e[i].ix)
                        return 5 === e[i].ty ? h[i] : h[i]();
                    i += 1
                }
                throw new Error
            }
            var o, l = propertyGroupFactory(a, n), h = [], p = r.ef.length;
            for (o = 0; o < p; o += 1)
                5 === r.ef[o].ty ? h.push(t(r.ef[o], i.effectElements[o], i.effectElements[o].propertyGroup, s)) : h.push(e(i.effectElements[o], r.ef[o].ty, s, l));
            return "ADBE Color Control" === r.mn && Object.defineProperty(a, "color", {
                get: function() {
                    return h[0]()
                }
            }),
            Object.defineProperties(a, {
                numProperties: {
                    get: function() {
                        return r.np
                    }
                },
                _name: {
                    value: r.nm
                },
                propertyGroup: {
                    value: l
                }
            }),
            a.enabled = 0 !== r.en,
            a.active = a.enabled,
            a
        }
        function e(t, e, r, i) {
            var n = ExpressionPropertyInterface(t.p);
            return t.p.setGroupProperty && t.p.setGroupProperty(PropertyInterface("", i)),
            function() {
                return 10 === e ? r.comp.compInterface(t.p.v) : n()
            }
        }
        return {
            createEffectsInterface: function(e, r) {
                if (e.effectsManager) {
                    var i, n = [], s = e.data.ef, a = e.effectsManager.effectElements.length;
                    for (i = 0; i < a; i += 1)
                        n.push(t(s[i], e.effectsManager.effectElements[i], r, e));
                    var o = e.data.ef || []
                      , l = function(t) {
                        for (i = 0,
                        a = o.length; i < a; ) {
                            if (t === o[i].nm || t === o[i].mn || t === o[i].ix)
                                return n[i];
                            i += 1
                        }
                        return null
                    };
                    return Object.defineProperty(l, "numProperties", {
                        get: function() {
                            return o.length
                        }
                    }),
                    l
                }
                return null
            }
        }
    }(), ShapePathInterface = function(t, e, r) {
        function i(t) {
            return "Shape" === t || "shape" === t || "Path" === t || "path" === t || "ADBE Vector Shape" === t || 2 === t ? i.path : null
        }
        var n = e.sh
          , s = propertyGroupFactory(i, r);
        return n.setGroupProperty(PropertyInterface("Path", s)),
        Object.defineProperties(i, {
            path: {
                get: function() {
                    return n.k && n.getValue(),
                    n
                }
            },
            shape: {
                get: function() {
                    return n.k && n.getValue(),
                    n
                }
            },
            _name: {
                value: t.nm
            },
            ix: {
                value: t.ix
            },
            propertyIndex: {
                value: t.ix
            },
            mn: {
                value: t.mn
            },
            propertyGroup: {
                value: r
            }
        }),
        i
    }, ShapeExpressionInterface = function() {
        function t(t, n, o) {
            var u, d = [], m = t ? t.length : 0;
            for (u = 0; u < m; u += 1)
                "gr" === t[u].ty ? d.push(e(t[u], n[u], o)) : "fl" === t[u].ty ? d.push(r(t[u], n[u], o)) : "st" === t[u].ty ? d.push(s(t[u], n[u], o)) : "tm" === t[u].ty ? d.push(a(t[u], n[u], o)) : "tr" === t[u].ty || ("el" === t[u].ty ? d.push(l(t[u], n[u], o)) : "sr" === t[u].ty ? d.push(h(t[u], n[u], o)) : "sh" === t[u].ty ? d.push(ShapePathInterface(t[u], n[u], o)) : "rc" === t[u].ty ? d.push(p(t[u], n[u], o)) : "rd" === t[u].ty ? d.push(c(t[u], n[u], o)) : "rp" === t[u].ty ? d.push(f(t[u], n[u], o)) : "gf" === t[u].ty ? d.push(i(t[u], n[u], o)) : d.push((t[u],
                n[u],
                function() {
                    return null
                }
                )));
            return d
        }
        function e(e, r, i) {
            var n = function(t) {
                switch (t) {
                case "ADBE Vectors Group":
                case "Contents":
                case 2:
                    return n.content;
                default:
                    return n.transform
                }
            };
            n.propertyGroup = propertyGroupFactory(n, i);
            var s = function(e, r, i) {
                var n, s = function(t) {
                    for (var e = 0, r = n.length; e < r; ) {
                        if (n[e]._name === t || n[e].mn === t || n[e].propertyIndex === t || n[e].ix === t || n[e].ind === t)
                            return n[e];
                        e += 1
                    }
                    return "number" == typeof t ? n[t - 1] : null
                };
                s.propertyGroup = propertyGroupFactory(s, i),
                n = t(e.it, r.it, s.propertyGroup),
                s.numProperties = n.length;
                var a = o(e.it[e.it.length - 1], r.it[r.it.length - 1], s.propertyGroup);
                return s.transform = a,
                s.propertyIndex = e.cix,
                s._name = e.nm,
                s
            }(e, r, n.propertyGroup)
              , a = o(e.it[e.it.length - 1], r.it[r.it.length - 1], n.propertyGroup);
            return n.content = s,
            n.transform = a,
            Object.defineProperty(n, "_name", {
                get: function() {
                    return e.nm
                }
            }),
            n.numProperties = e.np,
            n.propertyIndex = e.ix,
            n.nm = e.nm,
            n.mn = e.mn,
            n
        }
        function r(t, e, r) {
            function i(t) {
                return "Color" === t || "color" === t ? i.color : "Opacity" === t || "opacity" === t ? i.opacity : null
            }
            return Object.defineProperties(i, {
                color: {
                    get: ExpressionPropertyInterface(e.c)
                },
                opacity: {
                    get: ExpressionPropertyInterface(e.o)
                },
                _name: {
                    value: t.nm
                },
                mn: {
                    value: t.mn
                }
            }),
            e.c.setGroupProperty(PropertyInterface("Color", r)),
            e.o.setGroupProperty(PropertyInterface("Opacity", r)),
            i
        }
        function i(t, e, r) {
            function i(t) {
                return "Start Point" === t || "start point" === t ? i.startPoint : "End Point" === t || "end point" === t ? i.endPoint : "Opacity" === t || "opacity" === t ? i.opacity : null
            }
            return Object.defineProperties(i, {
                startPoint: {
                    get: ExpressionPropertyInterface(e.s)
                },
                endPoint: {
                    get: ExpressionPropertyInterface(e.e)
                },
                opacity: {
                    get: ExpressionPropertyInterface(e.o)
                },
                type: {
                    get: function() {
                        return "a"
                    }
                },
                _name: {
                    value: t.nm
                },
                mn: {
                    value: t.mn
                }
            }),
            e.s.setGroupProperty(PropertyInterface("Start Point", r)),
            e.e.setGroupProperty(PropertyInterface("End Point", r)),
            e.o.setGroupProperty(PropertyInterface("Opacity", r)),
            i
        }
        function n() {
            return function() {
                return null
            }
        }
        function s(t, e, r) {
            function i(r) {
                Object.defineProperty(h, t.d[r].nm, {
                    get: ExpressionPropertyInterface(e.d.dataProps[r].p)
                })
            }
            function n(t) {
                return "Color" === t || "color" === t ? n.color : "Opacity" === t || "opacity" === t ? n.opacity : "Stroke Width" === t || "stroke width" === t ? n.strokeWidth : null
            }
            var s, a = propertyGroupFactory(n, r), o = propertyGroupFactory(h, a), l = t.d ? t.d.length : 0, h = {};
            for (s = 0; s < l; s += 1)
                i(s),
                e.d.dataProps[s].p.setGroupProperty(o);
            return Object.defineProperties(n, {
                color: {
                    get: ExpressionPropertyInterface(e.c)
                },
                opacity: {
                    get: ExpressionPropertyInterface(e.o)
                },
                strokeWidth: {
                    get: ExpressionPropertyInterface(e.w)
                },
                dash: {
                    get: function() {
                        return h
                    }
                },
                _name: {
                    value: t.nm
                },
                mn: {
                    value: t.mn
                }
            }),
            e.c.setGroupProperty(PropertyInterface("Color", a)),
            e.o.setGroupProperty(PropertyInterface("Opacity", a)),
            e.w.setGroupProperty(PropertyInterface("Stroke Width", a)),
            n
        }
        function a(t, e, r) {
            function i(e) {
                return e === t.e.ix || "End" === e || "end" === e ? i.end : e === t.s.ix ? i.start : e === t.o.ix ? i.offset : null
            }
            var n = propertyGroupFactory(i, r);
            return i.propertyIndex = t.ix,
            e.s.setGroupProperty(PropertyInterface("Start", n)),
            e.e.setGroupProperty(PropertyInterface("End", n)),
            e.o.setGroupProperty(PropertyInterface("Offset", n)),
            i.propertyIndex = t.ix,
            i.propertyGroup = r,
            Object.defineProperties(i, {
                start: {
                    get: ExpressionPropertyInterface(e.s)
                },
                end: {
                    get: ExpressionPropertyInterface(e.e)
                },
                offset: {
                    get: ExpressionPropertyInterface(e.o)
                },
                _name: {
                    value: t.nm
                }
            }),
            i.mn = t.mn,
            i
        }
        function o(t, e, r) {
            function i(e) {
                return t.a.ix === e || "Anchor Point" === e ? i.anchorPoint : t.o.ix === e || "Opacity" === e ? i.opacity : t.p.ix === e || "Position" === e ? i.position : t.r.ix === e || "Rotation" === e || "ADBE Vector Rotation" === e ? i.rotation : t.s.ix === e || "Scale" === e ? i.scale : t.sk && t.sk.ix === e || "Skew" === e ? i.skew : t.sa && t.sa.ix === e || "Skew Axis" === e ? i.skewAxis : null
            }
            var n = propertyGroupFactory(i, r);
            return e.transform.mProps.o.setGroupProperty(PropertyInterface("Opacity", n)),
            e.transform.mProps.p.setGroupProperty(PropertyInterface("Position", n)),
            e.transform.mProps.a.setGroupProperty(PropertyInterface("Anchor Point", n)),
            e.transform.mProps.s.setGroupProperty(PropertyInterface("Scale", n)),
            e.transform.mProps.r.setGroupProperty(PropertyInterface("Rotation", n)),
            e.transform.mProps.sk && (e.transform.mProps.sk.setGroupProperty(PropertyInterface("Skew", n)),
            e.transform.mProps.sa.setGroupProperty(PropertyInterface("Skew Angle", n))),
            e.transform.op.setGroupProperty(PropertyInterface("Opacity", n)),
            Object.defineProperties(i, {
                opacity: {
                    get: ExpressionPropertyInterface(e.transform.mProps.o)
                },
                position: {
                    get: ExpressionPropertyInterface(e.transform.mProps.p)
                },
                anchorPoint: {
                    get: ExpressionPropertyInterface(e.transform.mProps.a)
                },
                scale: {
                    get: ExpressionPropertyInterface(e.transform.mProps.s)
                },
                rotation: {
                    get: ExpressionPropertyInterface(e.transform.mProps.r)
                },
                skew: {
                    get: ExpressionPropertyInterface(e.transform.mProps.sk)
                },
                skewAxis: {
                    get: ExpressionPropertyInterface(e.transform.mProps.sa)
                },
                _name: {
                    value: t.nm
                }
            }),
            i.ty = "tr",
            i.mn = t.mn,
            i.propertyGroup = r,
            i
        }
        function l(t, e, r) {
            function i(e) {
                return t.p.ix === e ? i.position : t.s.ix === e ? i.size : null
            }
            var n = propertyGroupFactory(i, r);
            i.propertyIndex = t.ix;
            var s = "tm" === e.sh.ty ? e.sh.prop : e.sh;
            return s.s.setGroupProperty(PropertyInterface("Size", n)),
            s.p.setGroupProperty(PropertyInterface("Position", n)),
            Object.defineProperties(i, {
                size: {
                    get: ExpressionPropertyInterface(s.s)
                },
                position: {
                    get: ExpressionPropertyInterface(s.p)
                },
                _name: {
                    value: t.nm
                }
            }),
            i.mn = t.mn,
            i
        }
        function h(t, e, r) {
            function i(e) {
                return t.p.ix === e ? i.position : t.r.ix === e ? i.rotation : t.pt.ix === e ? i.points : t.or.ix === e || "ADBE Vector Star Outer Radius" === e ? i.outerRadius : t.os.ix === e ? i.outerRoundness : !t.ir || t.ir.ix !== e && "ADBE Vector Star Inner Radius" !== e ? t.is && t.is.ix === e ? i.innerRoundness : null : i.innerRadius
            }
            var n = propertyGroupFactory(i, r)
              , s = "tm" === e.sh.ty ? e.sh.prop : e.sh;
            return i.propertyIndex = t.ix,
            s.or.setGroupProperty(PropertyInterface("Outer Radius", n)),
            s.os.setGroupProperty(PropertyInterface("Outer Roundness", n)),
            s.pt.setGroupProperty(PropertyInterface("Points", n)),
            s.p.setGroupProperty(PropertyInterface("Position", n)),
            s.r.setGroupProperty(PropertyInterface("Rotation", n)),
            t.ir && (s.ir.setGroupProperty(PropertyInterface("Inner Radius", n)),
            s.is.setGroupProperty(PropertyInterface("Inner Roundness", n))),
            Object.defineProperties(i, {
                position: {
                    get: ExpressionPropertyInterface(s.p)
                },
                rotation: {
                    get: ExpressionPropertyInterface(s.r)
                },
                points: {
                    get: ExpressionPropertyInterface(s.pt)
                },
                outerRadius: {
                    get: ExpressionPropertyInterface(s.or)
                },
                outerRoundness: {
                    get: ExpressionPropertyInterface(s.os)
                },
                innerRadius: {
                    get: ExpressionPropertyInterface(s.ir)
                },
                innerRoundness: {
                    get: ExpressionPropertyInterface(s.is)
                },
                _name: {
                    value: t.nm
                }
            }),
            i.mn = t.mn,
            i
        }
        function p(t, e, r) {
            function i(e) {
                return t.p.ix === e ? i.position : t.r.ix === e ? i.roundness : t.s.ix === e || "Size" === e || "ADBE Vector Rect Size" === e ? i.size : null
            }
            var n = propertyGroupFactory(i, r)
              , s = "tm" === e.sh.ty ? e.sh.prop : e.sh;
            return i.propertyIndex = t.ix,
            s.p.setGroupProperty(PropertyInterface("Position", n)),
            s.s.setGroupProperty(PropertyInterface("Size", n)),
            s.r.setGroupProperty(PropertyInterface("Rotation", n)),
            Object.defineProperties(i, {
                position: {
                    get: ExpressionPropertyInterface(s.p)
                },
                roundness: {
                    get: ExpressionPropertyInterface(s.r)
                },
                size: {
                    get: ExpressionPropertyInterface(s.s)
                },
                _name: {
                    value: t.nm
                }
            }),
            i.mn = t.mn,
            i
        }
        function c(t, e, r) {
            function i(e) {
                return t.r.ix === e || "Round Corners 1" === e ? i.radius : null
            }
            var n = propertyGroupFactory(i, r)
              , s = e;
            return i.propertyIndex = t.ix,
            s.rd.setGroupProperty(PropertyInterface("Radius", n)),
            Object.defineProperties(i, {
                radius: {
                    get: ExpressionPropertyInterface(s.rd)
                },
                _name: {
                    value: t.nm
                }
            }),
            i.mn = t.mn,
            i
        }
        function f(t, e, r) {
            function i(e) {
                return t.c.ix === e || "Copies" === e ? i.copies : t.o.ix === e || "Offset" === e ? i.offset : null
            }
            var n = propertyGroupFactory(i, r)
              , s = e;
            return i.propertyIndex = t.ix,
            s.c.setGroupProperty(PropertyInterface("Copies", n)),
            s.o.setGroupProperty(PropertyInterface("Offset", n)),
            Object.defineProperties(i, {
                copies: {
                    get: ExpressionPropertyInterface(s.c)
                },
                offset: {
                    get: ExpressionPropertyInterface(s.o)
                },
                _name: {
                    value: t.nm
                }
            }),
            i.mn = t.mn,
            i
        }
        return function(e, r, i) {
            function n(t) {
                if ("number" == typeof t)
                    return 0 === (t = void 0 === t ? 1 : t) ? i : s[t - 1];
                for (var e = 0, r = s.length; e < r; ) {
                    if (s[e]._name === t)
                        return s[e];
                    e += 1
                }
                return null
            }
            var s;
            return n.propertyGroup = propertyGroupFactory(n, (function() {
                return i
            }
            )),
            s = t(e, r, n.propertyGroup),
            n.numProperties = s.length,
            n._name = "Contents",
            n
        }
    }(), TextExpressionInterface = function(t) {
        function e(t) {
            return "ADBE Text Document" === t ? e.sourceText : null
        }
        var r, i;
        return Object.defineProperty(e, "sourceText", {
            get: function() {
                t.textProperty.getValue();
                var e = t.textProperty.currentData.t;
                return e !== r && (r = t.textProperty.currentData.t,
                (i = new String(e)).value = e || new String(e),
                Object.defineProperty(i, "style", {
                    get: function() {
                        return {
                            fillColor: t.textProperty.currentData.fc
                        }
                    }
                })),
                i
            }
        }),
        e
    }, FootageInterface = (dataInterfaceFactory = function(t) {
        function e(t) {
            return "Outline" === t ? e.outlineInterface() : null
        }
        return e._name = "Outline",
        e.outlineInterface = function(t) {
            function e(t) {
                if (i[t])
                    return r = t,
                    "object" === _typeof$2(i = i[t]) ? e : i;
                var n = t.indexOf(r);
                if (-1 !== n) {
                    var s = parseInt(t.substr(n + r.length), 10);
                    return "object" === _typeof$2(i = i[s]) ? e : i
                }
                return ""
            }
            var r = ""
              , i = t.getFootageData();
            return function() {
                return r = "",
                i = t.getFootageData(),
                e
            }
        }(t),
        e
    }
    ,
    function(t) {
        function e(t) {
            return "Data" === t ? e.dataInterface : null
        }
        return e._name = "Data",
        e.dataInterface = dataInterfaceFactory(t),
        e
    }
    ), dataInterfaceFactory, interfaces = {
        layer: LayerExpressionInterface,
        effects: EffectsExpressionInterface,
        comp: CompExpressionInterface,
        shape: ShapeExpressionInterface,
        text: TextExpressionInterface,
        footage: FootageInterface
    }, propTypes = {
        SHAPE: "shape"
    }, ExpressionManager = function() {
        function $bm_isInstanceOfArray(t) {
            return t.constructor === Array || t.constructor === Float32Array
        }
        function isNumerable(t, e) {
            return "number" === t || "boolean" === t || "string" === t || e instanceof Number
        }
        function $bm_neg(t) {
            var e = _typeof(t);
            if ("number" === e || "boolean" === e || t instanceof Number)
                return -t;
            if ($bm_isInstanceOfArray(t)) {
                var r, i = t.length, n = [];
                for (r = 0; r < i; r += 1)
                    n[r] = -t[r];
                return n
            }
            return t.propType ? t.v : -t
        }
        function sum(t, e) {
            var r = _typeof(t)
              , i = _typeof(e);
            if ("string" === r || "string" === i)
                return t + e;
            if (isNumerable(r, t) && isNumerable(i, e))
                return t + e;
            if ($bm_isInstanceOfArray(t) && isNumerable(i, e))
                return (t = t.slice(0))[0] += e,
                t;
            if (isNumerable(r, t) && $bm_isInstanceOfArray(e))
                return (e = e.slice(0))[0] = t + e[0],
                e;
            if ($bm_isInstanceOfArray(t) && $bm_isInstanceOfArray(e)) {
                for (var n = 0, s = t.length, a = e.length, o = []; n < s || n < a; )
                    ("number" == typeof t[n] || t[n]instanceof Number) && ("number" == typeof e[n] || e[n]instanceof Number) ? o[n] = t[n] + e[n] : o[n] = void 0 === e[n] ? t[n] : t[n] || e[n],
                    n += 1;
                return o
            }
            return 0
        }
        function sub(t, e) {
            var r = _typeof(t)
              , i = _typeof(e);
            if (isNumerable(r, t) && isNumerable(i, e))
                return "string" === r && (t = parseInt(t, 10)),
                "string" === i && (e = parseInt(e, 10)),
                t - e;
            if ($bm_isInstanceOfArray(t) && isNumerable(i, e))
                return (t = t.slice(0))[0] -= e,
                t;
            if (isNumerable(r, t) && $bm_isInstanceOfArray(e))
                return (e = e.slice(0))[0] = t - e[0],
                e;
            if ($bm_isInstanceOfArray(t) && $bm_isInstanceOfArray(e)) {
                for (var n = 0, s = t.length, a = e.length, o = []; n < s || n < a; )
                    ("number" == typeof t[n] || t[n]instanceof Number) && ("number" == typeof e[n] || e[n]instanceof Number) ? o[n] = t[n] - e[n] : o[n] = void 0 === e[n] ? t[n] : t[n] || e[n],
                    n += 1;
                return o
            }
            return 0
        }
        function mul(t, e) {
            var r, i, n, s = _typeof(t), a = _typeof(e);
            if (isNumerable(s, t) && isNumerable(a, e))
                return t * e;
            if ($bm_isInstanceOfArray(t) && isNumerable(a, e)) {
                for (n = t.length,
                r = createTypedArray("float32", n),
                i = 0; i < n; i += 1)
                    r[i] = t[i] * e;
                return r
            }
            if (isNumerable(s, t) && $bm_isInstanceOfArray(e)) {
                for (n = e.length,
                r = createTypedArray("float32", n),
                i = 0; i < n; i += 1)
                    r[i] = t * e[i];
                return r
            }
            return 0
        }
        function div(t, e) {
            var r, i, n, s = _typeof(t), a = _typeof(e);
            if (isNumerable(s, t) && isNumerable(a, e))
                return t / e;
            if ($bm_isInstanceOfArray(t) && isNumerable(a, e)) {
                for (n = t.length,
                r = createTypedArray("float32", n),
                i = 0; i < n; i += 1)
                    r[i] = t[i] / e;
                return r
            }
            if (isNumerable(s, t) && $bm_isInstanceOfArray(e)) {
                for (n = e.length,
                r = createTypedArray("float32", n),
                i = 0; i < n; i += 1)
                    r[i] = t / e[i];
                return r
            }
            return 0
        }
        function mod(t, e) {
            return "string" == typeof t && (t = parseInt(t, 10)),
            "string" == typeof e && (e = parseInt(e, 10)),
            t % e
        }
        function clamp(t, e, r) {
            if (e > r) {
                var i = r;
                r = e,
                e = i
            }
            return Math.min(Math.max(t, e), r)
        }
        function radiansToDegrees(t) {
            return t / degToRads
        }
        function degreesToRadians(t) {
            return t * degToRads
        }
        function length(t, e) {
            if ("number" == typeof t || t instanceof Number)
                return e = e || 0,
                Math.abs(t - e);
            var r;
            e || (e = helperLengthArray);
            var i = Math.min(t.length, e.length)
              , n = 0;
            for (r = 0; r < i; r += 1)
                n += Math.pow(e[r] - t[r], 2);
            return Math.sqrt(n)
        }
        function normalize(t) {
            return div(t, length(t))
        }
        function rgbToHsl(t) {
            var e, r, i = t[0], n = t[1], s = t[2], a = Math.max(i, n, s), o = Math.min(i, n, s), l = (a + o) / 2;
            if (a === o)
                e = 0,
                r = 0;
            else {
                var h = a - o;
                switch (r = l > .5 ? h / (2 - a - o) : h / (a + o),
                a) {
                case i:
                    e = (n - s) / h + (n < s ? 6 : 0);
                    break;
                case n:
                    e = (s - i) / h + 2;
                    break;
                case s:
                    e = (i - n) / h + 4
                }
                e /= 6
            }
            return [e, r, l, t[3]]
        }
        function hue2rgb(t, e, r) {
            return r < 0 && (r += 1),
            r > 1 && (r -= 1),
            r < 1 / 6 ? t + 6 * (e - t) * r : r < .5 ? e : r < 2 / 3 ? t + (e - t) * (2 / 3 - r) * 6 : t
        }
        function hslToRgb(t) {
            var e, r, i, n = t[0], s = t[1], a = t[2];
            if (0 === s)
                e = a,
                i = a,
                r = a;
            else {
                var o = a < .5 ? a * (1 + s) : a + s - a * s
                  , l = 2 * a - o;
                e = hue2rgb(l, o, n + 1 / 3),
                r = hue2rgb(l, o, n),
                i = hue2rgb(l, o, n - 1 / 3)
            }
            return [e, r, i, t[3]]
        }
        function linear(t, e, r, i, n) {
            if (void 0 !== i && void 0 !== n || (i = e,
            n = r,
            e = 0,
            r = 1),
            r < e) {
                var s = r;
                r = e,
                e = s
            }
            if (t <= e)
                return i;
            if (t >= r)
                return n;
            var a, o = r === e ? 0 : (t - e) / (r - e);
            if (!i.length)
                return i + (n - i) * o;
            var l = i.length
              , h = createTypedArray("float32", l);
            for (a = 0; a < l; a += 1)
                h[a] = i[a] + (n[a] - i[a]) * o;
            return h
        }
        function random(t, e) {
            if (void 0 === e && (void 0 === t ? (t = 0,
            e = 1) : (e = t,
            t = void 0)),
            e.length) {
                var r, i = e.length;
                t || (t = createTypedArray("float32", i));
                var n = createTypedArray("float32", i)
                  , s = BMMath.random();
                for (r = 0; r < i; r += 1)
                    n[r] = t[r] + s * (e[r] - t[r]);
                return n
            }
            return void 0 === t && (t = 0),
            t + BMMath.random() * (e - t)
        }
        function createPath(t, e, r, i) {
            var n, s = t.length, a = shapePool.newElement();
            a.setPathData(!!i, s);
            var o, l, h = [0, 0];
            for (n = 0; n < s; n += 1)
                o = e && e[n] ? e[n] : h,
                l = r && r[n] ? r[n] : h,
                a.setTripleAt(t[n][0], t[n][1], l[0] + t[n][0], l[1] + t[n][1], o[0] + t[n][0], o[1] + t[n][1], n, !0);
            return a
        }
        function initiateExpression(elem, data, property) {
            function noOp(t) {
                return t
            }
            function loopInDuration(t, e) {
                return loopIn(t, e, !0)
            }
            function loopOutDuration(t, e) {
                return loopOut(t, e, !0)
            }
            function lookAt(t, e) {
                var r = [e[0] - t[0], e[1] - t[1], e[2] - t[2]]
                  , i = Math.atan2(r[0], Math.sqrt(r[1] * r[1] + r[2] * r[2])) / degToRads;
                return [-Math.atan2(r[1], r[2]) / degToRads, i, 0]
            }
            function easeOut(t, e, r, i, n) {
                return applyEase(easeOutBez, t, e, r, i, n)
            }
            function easeIn(t, e, r, i, n) {
                return applyEase(easeInBez, t, e, r, i, n)
            }
            function ease(t, e, r, i, n) {
                return applyEase(easeInOutBez, t, e, r, i, n)
            }
            function applyEase(t, e, r, i, n, s) {
                void 0 === n ? (n = r,
                s = i) : e = (e - r) / (i - r),
                e > 1 ? e = 1 : e < 0 && (e = 0);
                var a = t(e);
                if ($bm_isInstanceOfArray(n)) {
                    var o, l = n.length, h = createTypedArray("float32", l);
                    for (o = 0; o < l; o += 1)
                        h[o] = (s[o] - n[o]) * a + n[o];
                    return h
                }
                return (s - n) * a + n
            }
            function nearestKey(t) {
                var e, r, i, n = data.k.length;
                if (data.k.length && "number" != typeof data.k[0])
                    if (r = -1,
                    (t *= elem.comp.globalData.frameRate) < data.k[0].t)
                        r = 1,
                        i = data.k[0].t;
                    else {
                        for (e = 0; e < n - 1; e += 1) {
                            if (t === data.k[e].t) {
                                r = e + 1,
                                i = data.k[e].t;
                                break
                            }
                            if (t > data.k[e].t && t < data.k[e + 1].t) {
                                t - data.k[e].t > data.k[e + 1].t - t ? (r = e + 2,
                                i = data.k[e + 1].t) : (r = e + 1,
                                i = data.k[e].t);
                                break
                            }
                        }
                        -1 === r && (r = e + 1,
                        i = data.k[e].t)
                    }
                else
                    r = 0,
                    i = 0;
                var s = {};
                return s.index = r,
                s.time = i / elem.comp.globalData.frameRate,
                s
            }
            function key(t) {
                var e, r, i;
                if (!data.k.length || "number" == typeof data.k[0])
                    throw new Error("The property has no keyframe at index " + t);
                t -= 1,
                e = {
                    time: data.k[t].t / elem.comp.globalData.frameRate,
                    value: []
                };
                var n = Object.prototype.hasOwnProperty.call(data.k[t], "s") ? data.k[t].s : data.k[t - 1].e;
                for (i = n.length,
                r = 0; r < i; r += 1)
                    e[r] = n[r],
                    e.value[r] = n[r];
                return e
            }
            function framesToTime(t, e) {
                return e || (e = elem.comp.globalData.frameRate),
                t / e
            }
            function timeToFrames(t, e) {
                return t || 0 === t || (t = time),
                e || (e = elem.comp.globalData.frameRate),
                t * e
            }
            function seedRandom(t) {
                BMMath.seedrandom(randSeed + t)
            }
            function sourceRectAtTime() {
                return elem.sourceRectAtTime()
            }
            function substring(t, e) {
                return "string" == typeof value ? void 0 === e ? value.substring(t) : value.substring(t, e) : ""
            }
            function substr(t, e) {
                return "string" == typeof value ? void 0 === e ? value.substr(t) : value.substr(t, e) : ""
            }
            function posterizeTime(t) {
                time = 0 === t ? 0 : Math.floor(time * t) / t,
                value = valueAtTime(time)
            }
            function executeExpression(t) {
                return value = t,
                this.frameExpressionId === elem.globalData.frameId && "textSelector" !== this.propType ? value : ("textSelector" === this.propType && (textIndex = this.textIndex,
                textTotal = this.textTotal,
                selectorValue = this.selectorValue),
                thisLayer || (text = elem.layerInterface.text,
                thisLayer = elem.layerInterface,
                thisComp = elem.comp.compInterface,
                toWorld = thisLayer.toWorld.bind(thisLayer),
                fromWorld = thisLayer.fromWorld.bind(thisLayer),
                fromComp = thisLayer.fromComp.bind(thisLayer),
                toComp = thisLayer.toComp.bind(thisLayer),
                mask = thisLayer.mask ? thisLayer.mask.bind(thisLayer) : null,
                fromCompToSurface = fromComp),
                transform || (transform = elem.layerInterface("ADBE Transform Group"),
                $bm_transform = transform,
                transform && (anchorPoint = transform.anchorPoint)),
                4 !== elemType || content || (content = thisLayer("ADBE Root Vectors Group")),
                effect || (effect = thisLayer(4)),
                (hasParent = !(!elem.hierarchy || !elem.hierarchy.length)) && !parent && (parent = elem.hierarchy[0].layerInterface),
                time = this.comp.renderedFrame / this.comp.globalData.frameRate,
                _needsRandom && seedRandom(randSeed + time),
                needsVelocity && (velocity = velocityAtTime(time)),
                expression_function(),
                this.frameExpressionId = elem.globalData.frameId,
                scoped_bm_rt = scoped_bm_rt.propType === propTypes.SHAPE ? scoped_bm_rt.v : scoped_bm_rt)
            }
            if (!elem.globalData.renderConfig.runExpressions)
                return noOp;
            var val = data.x, needsVelocity = /velocity(?![\w\d])/.test(val), _needsRandom = -1 !== val.indexOf("random"), elemType = elem.data.ty, transform, $bm_transform, content, effect, thisProperty = property;
            thisProperty.valueAtTime = thisProperty.getValueAtTime,
            Object.defineProperty(thisProperty, "value", {
                get: function() {
                    return thisProperty.v
                }
            }),
            elem.comp.frameDuration = 1 / elem.comp.globalData.frameRate,
            elem.comp.displayStartTime = 0;
            var inPoint = elem.data.ip / elem.comp.globalData.frameRate, outPoint = elem.data.op / elem.comp.globalData.frameRate, width = elem.data.sw ? elem.data.sw : 0, height = elem.data.sh ? elem.data.sh : 0, name = elem.data.nm, loopIn, loop_in, loopOut, loop_out, smooth, toWorld, fromWorld, fromComp, toComp, fromCompToSurface, position, rotation, anchorPoint, scale, thisLayer, thisComp, mask, valueAtTime, velocityAtTime, scoped_bm_rt, expression_function = eval("[function _expression_function(){" + val + ";scoped_bm_rt=$bm_rt}]")[0], numKeys = property.kf ? data.k.length : 0, active = !this.data || !0 !== this.data.hd, wiggle = function(t, e) {
                var r, i, n = this.pv.length ? this.pv.length : 1, s = createTypedArray("float32", n), a = Math.floor(5 * time);
                for (r = 0,
                i = 0; r < a; ) {
                    for (i = 0; i < n; i += 1)
                        s[i] += -e + 2 * e * BMMath.random();
                    r += 1
                }
                var o = 5 * time
                  , l = o - Math.floor(o)
                  , h = createTypedArray("float32", n);
                if (n > 1) {
                    for (i = 0; i < n; i += 1)
                        h[i] = this.pv[i] + s[i] + (-e + 2 * e * BMMath.random()) * l;
                    return h
                }
                return this.pv + s[0] + (-e + 2 * e * BMMath.random()) * l
            }
            .bind(this);
            thisProperty.loopIn && (loopIn = thisProperty.loopIn.bind(thisProperty),
            loop_in = loopIn),
            thisProperty.loopOut && (loopOut = thisProperty.loopOut.bind(thisProperty),
            loop_out = loopOut),
            thisProperty.smooth && (smooth = thisProperty.smooth.bind(thisProperty)),
            this.getValueAtTime && (valueAtTime = this.getValueAtTime.bind(this)),
            this.getVelocityAtTime && (velocityAtTime = this.getVelocityAtTime.bind(this));
            var comp = elem.comp.globalData.projectInterface.bind(elem.comp.globalData.projectInterface), time, velocity, value, text, textIndex, textTotal, selectorValue, index = elem.data.ind, hasParent = !(!elem.hierarchy || !elem.hierarchy.length), parent, randSeed = Math.floor(1e6 * Math.random()), globalData = elem.globalData;
            return executeExpression.__preventDeadCodeRemoval = [$bm_transform, anchorPoint, time, velocity, inPoint, outPoint, width, height, name, loop_in, loop_out, smooth, toComp, fromCompToSurface, toWorld, fromWorld, mask, position, rotation, scale, thisComp, numKeys, active, wiggle, loopInDuration, loopOutDuration, comp, lookAt, easeOut, easeIn, ease, nearestKey, key, text, textIndex, textTotal, selectorValue, framesToTime, timeToFrames, sourceRectAtTime, substring, substr, posterizeTime, index, globalData],
            executeExpression
        }
        var ob = {}
          , Math = BMMath
          , window = null
          , document = null
          , XMLHttpRequest = null
          , fetch = null
          , frames = null;
        initialize$2(BMMath);
        var easeInBez = BezierFactory.getBezierEasing(.333, 0, .833, .833, "easeIn").get
          , easeOutBez = BezierFactory.getBezierEasing(.167, .167, .667, 1, "easeOut").get
          , easeInOutBez = BezierFactory.getBezierEasing(.33, 0, .667, 1, "easeInOut").get
          , add = sum
          , $bm_sum = sum
          , $bm_sub = sub
          , $bm_mul = mul
          , $bm_div = div
          , $bm_mod = mod
          , radians_to_degrees = radiansToDegrees
          , degrees_to_radians = radiansToDegrees
          , helperLengthArray = [0, 0, 0, 0, 0, 0];
        return ob.initiateExpression = initiateExpression,
        ob.__preventDeadCodeRemoval = [window, document, XMLHttpRequest, fetch, frames, $bm_neg, add, $bm_sum, $bm_sub, $bm_mul, $bm_div, $bm_mod, clamp, radians_to_degrees, degreesToRadians, degrees_to_radians, normalize, rgbToHsl, hslToRgb, linear, random, createPath],
        ob
    }(), expressionHelpers = {
        searchExpressions: function(t, e, r) {
            e.x && (r.k = !0,
            r.x = !0,
            r.initiateExpression = ExpressionManager.initiateExpression,
            r.effectsSequence.push(r.initiateExpression(t, e, r).bind(r)))
        },
        getSpeedAtTime: function(t) {
            var e = this.getValueAtTime(t)
              , r = this.getValueAtTime(t + -.01)
              , i = 0;
            if (e.length) {
                var n;
                for (n = 0; n < e.length; n += 1)
                    i += Math.pow(r[n] - e[n], 2);
                i = 100 * Math.sqrt(i)
            } else
                i = 0;
            return i
        },
        getVelocityAtTime: function(t) {
            if (void 0 !== this.vel)
                return this.vel;
            var e, r, i = -.001, n = this.getValueAtTime(t), s = this.getValueAtTime(t + i);
            if (n.length)
                for (e = createTypedArray("float32", n.length),
                r = 0; r < n.length; r += 1)
                    e[r] = (s[r] - n[r]) / i;
            else
                e = (s - n) / i;
            return e
        },
        getValueAtTime: function(t) {
            return t *= this.elem.globalData.frameRate,
            (t -= this.offsetTime) !== this._cachingAtTime.lastFrame && (this._cachingAtTime.lastIndex = this._cachingAtTime.lastFrame < t ? this._cachingAtTime.lastIndex : 0,
            this._cachingAtTime.value = this.interpolateValue(t, this._cachingAtTime),
            this._cachingAtTime.lastFrame = t),
            this._cachingAtTime.value
        },
        getStaticValueAtTime: function() {
            return this.pv
        },
        setGroupProperty: function(t) {
            this.propertyGroup = t
        }
    };
    SVGComposableEffect.prototype = {
        createMergeNode: function(t, e) {
            var r, i, n = createNS("feMerge");
            for (n.setAttribute("result", t),
            i = 0; i < e.length; i += 1)
                (r = createNS("feMergeNode")).setAttribute("in", e[i]),
                n.appendChild(r),
                n.appendChild(r);
            return n
        }
    };
    var linearFilterValue = "0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0";
    extendPrototype([SVGComposableEffect], SVGTintFilter),
    SVGTintFilter.prototype.renderFrame = function(t) {
        if (t || this.filterManager._mdf) {
            var e = this.filterManager.effectElements[0].p.v
              , r = this.filterManager.effectElements[1].p.v
              , i = this.filterManager.effectElements[2].p.v / 100;
            this.linearFilter.setAttribute("values", linearFilterValue + " " + i + " 0"),
            this.matrixFilter.setAttribute("values", r[0] - e[0] + " 0 0 0 " + e[0] + " " + (r[1] - e[1]) + " 0 0 0 " + e[1] + " " + (r[2] - e[2]) + " 0 0 0 " + e[2] + " 0 0 0 1 0")
        }
    }
    ,
    SVGFillFilter.prototype.renderFrame = function(t) {
        if (t || this.filterManager._mdf) {
            var e = this.filterManager.effectElements[2].p.v
              , r = this.filterManager.effectElements[6].p.v;
            this.matrixFilter.setAttribute("values", "0 0 0 0 " + e[0] + " 0 0 0 0 " + e[1] + " 0 0 0 0 " + e[2] + " 0 0 0 " + r + " 0")
        }
    }
    ,
    SVGStrokeEffect.prototype.initialize = function() {
        var t, e, r, i, n = this.elem.layerElement.children || this.elem.layerElement.childNodes;
        for (1 === this.filterManager.effectElements[1].p.v ? (i = this.elem.maskManager.masksProperties.length,
        r = 0) : i = 1 + (r = this.filterManager.effectElements[0].p.v - 1),
        (e = createNS("g")).setAttribute("fill", "none"),
        e.setAttribute("stroke-linecap", "round"),
        e.setAttribute("stroke-dashoffset", 1); r < i; r += 1)
            t = createNS("path"),
            e.appendChild(t),
            this.paths.push({
                p: t,
                m: r
            });
        if (3 === this.filterManager.effectElements[10].p.v) {
            var s = createNS("mask")
              , a = createElementID();
            s.setAttribute("id", a),
            s.setAttribute("mask-type", "alpha"),
            s.appendChild(e),
            this.elem.globalData.defs.appendChild(s);
            var o = createNS("g");
            for (o.setAttribute("mask", "url(" + getLocationHref() + "#" + a + ")"); n[0]; )
                o.appendChild(n[0]);
            this.elem.layerElement.appendChild(o),
            this.masker = s,
            e.setAttribute("stroke", "#fff")
        } else if (1 === this.filterManager.effectElements[10].p.v || 2 === this.filterManager.effectElements[10].p.v) {
            if (2 === this.filterManager.effectElements[10].p.v)
                for (n = this.elem.layerElement.children || this.elem.layerElement.childNodes; n.length; )
                    this.elem.layerElement.removeChild(n[0]);
            this.elem.layerElement.appendChild(e),
            this.elem.layerElement.removeAttribute("mask"),
            e.setAttribute("stroke", "#fff")
        }
        this.initialized = !0,
        this.pathMasker = e
    }
    ,
    SVGStrokeEffect.prototype.renderFrame = function(t) {
        var e;
        this.initialized || this.initialize();
        var r, i, n = this.paths.length;
        for (e = 0; e < n; e += 1)
            if (-1 !== this.paths[e].m && (r = this.elem.maskManager.viewData[this.paths[e].m],
            i = this.paths[e].p,
            (t || this.filterManager._mdf || r.prop._mdf) && i.setAttribute("d", r.lastPath),
            t || this.filterManager.effectElements[9].p._mdf || this.filterManager.effectElements[4].p._mdf || this.filterManager.effectElements[7].p._mdf || this.filterManager.effectElements[8].p._mdf || r.prop._mdf)) {
                var s;
                if (0 !== this.filterManager.effectElements[7].p.v || 100 !== this.filterManager.effectElements[8].p.v) {
                    var a = .01 * Math.min(this.filterManager.effectElements[7].p.v, this.filterManager.effectElements[8].p.v)
                      , o = .01 * Math.max(this.filterManager.effectElements[7].p.v, this.filterManager.effectElements[8].p.v)
                      , l = i.getTotalLength();
                    s = "0 0 0 " + l * a + " ";
                    var h, p = l * (o - a), c = 1 + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * .01, f = Math.floor(p / c);
                    for (h = 0; h < f; h += 1)
                        s += "1 " + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * .01 + " ";
                    s += "0 " + 10 * l + " 0 0"
                } else
                    s = "1 " + 2 * this.filterManager.effectElements[4].p.v * this.filterManager.effectElements[9].p.v * .01;
                i.setAttribute("stroke-dasharray", s)
            }
        if ((t || this.filterManager.effectElements[4].p._mdf) && this.pathMasker.setAttribute("stroke-width", 2 * this.filterManager.effectElements[4].p.v),
        (t || this.filterManager.effectElements[6].p._mdf) && this.pathMasker.setAttribute("opacity", this.filterManager.effectElements[6].p.v),
        (1 === this.filterManager.effectElements[10].p.v || 2 === this.filterManager.effectElements[10].p.v) && (t || this.filterManager.effectElements[3].p._mdf)) {
            var u = this.filterManager.effectElements[3].p.v;
            this.pathMasker.setAttribute("stroke", "rgb(" + bmFloor(255 * u[0]) + "," + bmFloor(255 * u[1]) + "," + bmFloor(255 * u[2]) + ")")
        }
    }
    ,
    SVGTritoneFilter.prototype.renderFrame = function(t) {
        if (t || this.filterManager._mdf) {
            var e = this.filterManager.effectElements[0].p.v
              , r = this.filterManager.effectElements[1].p.v
              , i = this.filterManager.effectElements[2].p.v
              , n = i[0] + " " + r[0] + " " + e[0]
              , s = i[1] + " " + r[1] + " " + e[1]
              , a = i[2] + " " + r[2] + " " + e[2];
            this.feFuncR.setAttribute("tableValues", n),
            this.feFuncG.setAttribute("tableValues", s),
            this.feFuncB.setAttribute("tableValues", a)
        }
    }
    ,
    SVGProLevelsFilter.prototype.createFeFunc = function(t, e) {
        var r = createNS(t);
        return r.setAttribute("type", "table"),
        e.appendChild(r),
        r
    }
    ,
    SVGProLevelsFilter.prototype.getTableValue = function(t, e, r, i, n) {
        for (var s, a, o = 0, l = Math.min(t, e), h = Math.max(t, e), p = Array.call(null, {
            length: 256
        }), c = 0, f = n - i, u = e - t; o <= 256; )
            a = (s = o / 256) <= l ? u < 0 ? n : i : s >= h ? u < 0 ? i : n : i + f * Math.pow((s - t) / u, 1 / r),
            p[c] = a,
            c += 1,
            o += 256 / 255;
        return p.join(" ")
    }
    ,
    SVGProLevelsFilter.prototype.renderFrame = function(t) {
        if (t || this.filterManager._mdf) {
            var e, r = this.filterManager.effectElements;
            this.feFuncRComposed && (t || r[3].p._mdf || r[4].p._mdf || r[5].p._mdf || r[6].p._mdf || r[7].p._mdf) && (e = this.getTableValue(r[3].p.v, r[4].p.v, r[5].p.v, r[6].p.v, r[7].p.v),
            this.feFuncRComposed.setAttribute("tableValues", e),
            this.feFuncGComposed.setAttribute("tableValues", e),
            this.feFuncBComposed.setAttribute("tableValues", e)),
            this.feFuncR && (t || r[10].p._mdf || r[11].p._mdf || r[12].p._mdf || r[13].p._mdf || r[14].p._mdf) && (e = this.getTableValue(r[10].p.v, r[11].p.v, r[12].p.v, r[13].p.v, r[14].p.v),
            this.feFuncR.setAttribute("tableValues", e)),
            this.feFuncG && (t || r[17].p._mdf || r[18].p._mdf || r[19].p._mdf || r[20].p._mdf || r[21].p._mdf) && (e = this.getTableValue(r[17].p.v, r[18].p.v, r[19].p.v, r[20].p.v, r[21].p.v),
            this.feFuncG.setAttribute("tableValues", e)),
            this.feFuncB && (t || r[24].p._mdf || r[25].p._mdf || r[26].p._mdf || r[27].p._mdf || r[28].p._mdf) && (e = this.getTableValue(r[24].p.v, r[25].p.v, r[26].p.v, r[27].p.v, r[28].p.v),
            this.feFuncB.setAttribute("tableValues", e)),
            this.feFuncA && (t || r[31].p._mdf || r[32].p._mdf || r[33].p._mdf || r[34].p._mdf || r[35].p._mdf) && (e = this.getTableValue(r[31].p.v, r[32].p.v, r[33].p.v, r[34].p.v, r[35].p.v),
            this.feFuncA.setAttribute("tableValues", e))
        }
    }
    ,
    extendPrototype([SVGComposableEffect], SVGDropShadowEffect),
    SVGDropShadowEffect.prototype.renderFrame = function(t) {
        if (t || this.filterManager._mdf) {
            if ((t || this.filterManager.effectElements[4].p._mdf) && this.feGaussianBlur.setAttribute("stdDeviation", this.filterManager.effectElements[4].p.v / 4),
            t || this.filterManager.effectElements[0].p._mdf) {
                var e = this.filterManager.effectElements[0].p.v;
                this.feFlood.setAttribute("flood-color", rgbToHex(Math.round(255 * e[0]), Math.round(255 * e[1]), Math.round(255 * e[2])))
            }
            if ((t || this.filterManager.effectElements[1].p._mdf) && this.feFlood.setAttribute("flood-opacity", this.filterManager.effectElements[1].p.v / 255),
            t || this.filterManager.effectElements[2].p._mdf || this.filterManager.effectElements[3].p._mdf) {
                var r = this.filterManager.effectElements[3].p.v
                  , i = (this.filterManager.effectElements[2].p.v - 90) * degToRads
                  , n = r * Math.cos(i)
                  , s = r * Math.sin(i);
                this.feOffset.setAttribute("dx", n),
                this.feOffset.setAttribute("dy", s)
            }
        }
    }
    ;
    var _svgMatteSymbols = [];
    return SVGMatte3Effect.prototype.findSymbol = function(t) {
        for (var e = 0, r = _svgMatteSymbols.length; e < r; ) {
            if (_svgMatteSymbols[e] === t)
                return _svgMatteSymbols[e];
            e += 1
        }
        return null
    }
    ,
    SVGMatte3Effect.prototype.replaceInParent = function(t, e) {
        var r = t.layerElement.parentNode;
        if (r) {
            for (var i, n = r.children, s = 0, a = n.length; s < a && n[s] !== t.layerElement; )
                s += 1;
            s <= a - 2 && (i = n[s + 1]);
            var o = createNS("use");
            o.setAttribute("href", "#" + e),
            i ? r.insertBefore(o, i) : r.appendChild(o)
        }
    }
    ,
    SVGMatte3Effect.prototype.setElementAsMask = function(t, e) {
        if (!this.findSymbol(e)) {
            var r = createElementID()
              , i = createNS("mask");
            i.setAttribute("id", e.layerId),
            i.setAttribute("mask-type", "alpha"),
            _svgMatteSymbols.push(e);
            var n = t.globalData.defs;
            n.appendChild(i);
            var s = createNS("symbol");
            s.setAttribute("id", r),
            this.replaceInParent(e, r),
            s.appendChild(e.layerElement),
            n.appendChild(s);
            var a = createNS("use");
            a.setAttribute("href", "#" + r),
            i.appendChild(a),
            e.data.hd = !1,
            e.show()
        }
        t.setMatte(e.layerId)
    }
    ,
    SVGMatte3Effect.prototype.initialize = function() {
        for (var t = this.filterManager.effectElements[0].p.v, e = this.elem.comp.elements, r = 0, i = e.length; r < i; )
            e[r] && e[r].data.ind === t && this.setElementAsMask(this.elem, e[r]),
            r += 1;
        this.initialized = !0
    }
    ,
    SVGMatte3Effect.prototype.renderFrame = function() {
        this.initialized || this.initialize()
    }
    ,
    SVGGaussianBlurEffect.prototype.renderFrame = function(t) {
        if (t || this.filterManager._mdf) {
            var e = .3 * this.filterManager.effectElements[0].p.v
              , r = this.filterManager.effectElements[1].p.v
              , i = 3 == r ? 0 : e
              , n = 2 == r ? 0 : e;
            this.feGaussianBlur.setAttribute("stdDeviation", i + " " + n);
            var s = 1 == this.filterManager.effectElements[2].p.v ? "wrap" : "duplicate";
            this.feGaussianBlur.setAttribute("edgeMode", s)
        }
    }
    ,
    registerRenderer("canvas", CanvasRenderer),
    registerRenderer("html", HybridRenderer),
    registerRenderer("svg", SVGRenderer),
    ShapeModifiers.registerModifier("tm", TrimModifier),
    ShapeModifiers.registerModifier("pb", PuckerAndBloatModifier),
    ShapeModifiers.registerModifier("rp", RepeaterModifier),
    ShapeModifiers.registerModifier("rd", RoundCornersModifier),
    ShapeModifiers.registerModifier("zz", ZigZagModifier),
    ShapeModifiers.registerModifier("op", OffsetPathModifier),
    setExpressionsPlugin(Expressions),
    setExpressionInterfaces(getInterface),
    initialize$1(),
    initialize(),
    registerEffect(20, SVGTintFilter, !0),
    registerEffect(21, SVGFillFilter, !0),
    registerEffect(22, SVGStrokeEffect, !1),
    registerEffect(23, SVGTritoneFilter, !0),
    registerEffect(24, SVGProLevelsFilter, !0),
    registerEffect(25, SVGDropShadowEffect, !0),
    registerEffect(28, SVGMatte3Effect, !1),
    registerEffect(29, SVGGaussianBlurEffect, !0),
    lottie
}
)),
bodymovin.loadAnimation({
    container: document.getElementById("v-icon"),
    renderer: "svg",
    loop: !1,
    autoplay: !0,
    path: "v-icon.json"
}),
$(window).on("load", (function() {
    $("body").removeClass("preload")
}
));
