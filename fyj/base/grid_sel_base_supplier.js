Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_supplier__fyj_auditing',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_supplier_code',type:'string'}},
	{col:{header:'供应商名称', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_supplier_name',type:'string'}},
	{col:{header:'供应商简称', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_supplier_jname',type:'string'}},
	{col:{header:'付款条件', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_pay_terms',type:'string'}},
	{col:{header:'法人代表', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_legal_representative',type:'string'}},
	{col:{header:'开户银行', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_depositary_bank',type:'string'}},
	{col:{header:'银行账号', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_bank_account',type:'string'}},
	{col:{header:'社会信用代码', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_social_credit_code',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'fyj_base_supplier__fyj_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_supplier__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_supplier__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_supplier__fyj_edit_dept',type:'string'}},
	{col:{header:'系统生成编码', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_supplier__system_create_code',type:'int'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_supplier__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_supplier__fyj_edit_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000}, field:{name:'fyj_base_supplier__fyj_supplier_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'sel_base_supplier'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}