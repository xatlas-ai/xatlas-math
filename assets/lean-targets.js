const leanTargets={
  "M054": {
    "name": [
      "同一个全局见证",
      "One global witness"
    ],
    "statement": "theorem atlas054 {V P A : Type} (U W : V → Prop)\n    (s : P → V → A) (f g : V → A)\n    (inc : ∀ v, U v → W v)\n    (matchAt : ∀ v, U v → f v = g v)\n    (lift : ∃ p, ∀ v, W v → s p v = f v) :\n    ∃ p, ∀ v, U v → s p v = g v := by",
    "example": "obtain ⟨p, hp⟩ := lift\nexact ⟨p, fun v hv => Eq.trans (hp v (inc v hv)) (matchAt v hv)⟩"
  },
  "M006": {
    "name": [
      "七个集合的反例",
      "Seven-set counterexample"
    ],
    "statement": "def family : List Nat := [0, 8, 9, 10, 11, 7, 15]\ndef freq (bit : Nat) := (family.filter fun x => (x &&& bit) != 0).length\ntheorem atlas006 :\n    family.Nodup ∧ family.length = 7 ∧ family.contains 7 = true ∧\n    (family.all fun x => family.all fun y => family.contains (x ||| y)) = true ∧\n    freq 1 = 4 ∧ freq 2 = 4 ∧ freq 4 = 2 ∧\n    2 * (freq 1 + freq 2 + freq 4) < 3 * family.length := by",
    "example": "decide"
  },
  "M055": {
    "name": [
      "两端非空的抽象反例",
      "Inhabited abstract countermodel"
    ],
    "statement": "def lhs (_ : Unit) (_ : Nat) : Bool := true\ndef rhs (_ : Unit) (_ : Nat) : Bool := false\ntheorem atlas055 :\n    ¬ (∀ x : Unit, ∃ y : Unit, ∃ N : Nat,\n        ∀ n : Nat, n > N → lhs x n = rhs y n) := by",
    "example": "intro h\nobtain ⟨y, N, hy⟩ := h ()\nhave bad : true = false := hy (N + 1) (Nat.lt_succ_self N)\ncases bad"
  }
}
