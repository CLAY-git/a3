Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');

	var cols = [
	{col:{header:'状态', width:92, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_sales_order_invoice__fyj_auditing',type:'string'}},
	{col:{header:'单号', width:132, sortable:true}, field:{name:'fyj_sales_order_invoice__fyj_invoice_code',type:'string'}},
	{col:{header:'客户名称', width:184, sortable:true}, field:{name:'fyj_sales_order_invoice__fyj_customer_name',type:'string'}},
	{col:{header:'开票金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_invoice__fyj_total_money',type:'float'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_sales_order_invoice__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_sales_order_invoice__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_sales_order_invoice__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_sales_order_invoice__fyj_edit_dept',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_customer_code',type:'string'}},
	{col:{header:'开户银行', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_depositary_bank',type:'string'}},
	{col:{header:'银行账号', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_bank_account',type:'string'}},
	{col:{header:'开票公司名', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_invoice_company',type:'string'}},
	{col:{header:'纳税人识别号', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_taxpayer_code',type:'string'}},
	{col:{header:'开票地址', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_billing_address',type:'string'}},
	{col:{header:'开票电话', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_invoice_phone',type:'string'}},
	{col:{header:'电票接收手机', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_receive_phone',type:'string'}},
	{col:{header:'电票接收邮箱', width:100, sortable:true, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_receive_email',type:'string'}},
	{col:{header:'备注', width:253, sortable:true}, field:{name:'fyj_sales_order_invoice__fyj_memo',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_edit_deptid',type:'string'}},
	{col:{header:'经手人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_sales_userid',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_customer_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice__fyj_invoice_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sales_order_invoice'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}