import { useMemo, useState } from 'react'
import { CATEGORIES, EMPTY_RESTAURANT_FORM, ZONES } from '../lib/constants'
import { toRestaurantPayload, validateRestaurantForm } from '../lib/validateRestaurant'
import Button from './Button'
import Input from './Input'
import RestaurantCard from './RestaurantCard'
import Select from './Select'
import Textarea from './Textarea'

export default function RestaurantForm({
  initialValues,
  submitLabel = '저장하기',
  submitting = false,
  submitError = '',
  onSubmit,
}) {
  const [values, setValues] = useState(() => ({
    ...EMPTY_RESTAURANT_FORM,
    ...initialValues,
  }))
  const [errors, setErrors] = useState({})

  const previewRestaurant = useMemo(
    () => ({
      id: 'preview',
      name: values.name.trim() || '가게 이름',
      zone: values.zone,
      category: values.category,
      address: values.address.trim() || '주소를 입력하면 여기에 표시됩니다',
      signature_menu: values.signature_menu.trim() || '대표 메뉴',
      price: values.price === '' ? 0 : Number(values.price) || 0,
      hours: values.hours,
      break_time: values.break_time.trim() || '없음',
      rating: values.rating === '' ? 0 : Number(values.rating) || 0,
      memo: values.memo,
    }),
    [values],
  )

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateRestaurantForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    await onSubmit(toRestaurantPayload(values))
  }

  return (
    <div className="form-layout">
      <form className="restaurant-form" onSubmit={handleSubmit} noValidate>
        {submitError ? (
          <div className="form-banner" role="alert">
            {submitError}
          </div>
        ) : null}

        <div className="form-grid">
          <Input
            id="name"
            name="name"
            label="가게 이름"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
            required
            placeholder="예: 대왕성"
          />
          <Select
            id="zone"
            name="zone"
            label="구역"
            value={values.zone}
            onChange={handleChange}
            options={ZONES}
            error={errors.zone}
            required
          />
          <Select
            id="category"
            name="category"
            label="분류"
            value={values.category}
            onChange={handleChange}
            options={CATEGORIES}
            error={errors.category}
            required
          />
          <Input
            id="address"
            name="address"
            label="주소"
            value={values.address}
            onChange={handleChange}
            error={errors.address}
            required
            placeholder="예: 월평로 65"
          />
          <Input
            id="signature_menu"
            name="signature_menu"
            label="대표 메뉴"
            value={values.signature_menu}
            onChange={handleChange}
            error={errors.signature_menu}
            required
            placeholder="예: 우동"
          />
          <Input
            id="price"
            name="price"
            label="가격 (원)"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={values.price}
            onChange={handleChange}
            error={errors.price}
            required
            placeholder="11000"
          />
          <Input
            id="hours"
            name="hours"
            label="영업시간"
            value={values.hours}
            onChange={handleChange}
            error={errors.hours}
            placeholder="예: 10:00~22:00"
            helper="선택 입력입니다."
          />
          <Input
            id="break_time"
            name="break_time"
            label="브레이크 타임"
            value={values.break_time}
            onChange={handleChange}
            error={errors.break_time}
            placeholder="예: 15:00~17:00 또는 없음"
            helper="없으면 ‘없음’이라고 적어 주세요."
          />
          <Input
            id="rating"
            name="rating"
            label="평점"
            type="number"
            min="0"
            max="5"
            step="0.1"
            inputMode="decimal"
            value={values.rating}
            onChange={handleChange}
            error={errors.rating}
            required
            helper="0.0부터 5.0까지 입력할 수 있습니다."
          />
        </div>

        <Textarea
          id="memo"
          name="memo"
          label="메모"
          value={values.memo}
          onChange={handleChange}
          error={errors.memo}
          placeholder="교육장에서 걸어가는 길, 추천 포인트, 주의할 점을 적어 주세요."
          maxLength={400}
          helper="최대 400자까지 적을 수 있습니다."
        />

        <div className="form-actions">
          <Button type="submit" variant="primary" size="lg" loading={submitting} disabled={submitting}>
            {submitting ? '저장 중…' : submitLabel}
          </Button>
        </div>
      </form>

      <aside className="form-preview" aria-live="polite">
        <p className="preview-kicker">입력 미리보기</p>
        <h2>카드가 이렇게 보여요</h2>
        <p className="preview-copy">
          입력값이 바뀔 때마다 아래 카드가 바로 다시 그려집니다. 제어 컴포넌트와 렌더링 흐름을 확인할 수
          있습니다.
        </p>
        <RestaurantCard restaurant={previewRestaurant} preview />
      </aside>
    </div>
  )
}
