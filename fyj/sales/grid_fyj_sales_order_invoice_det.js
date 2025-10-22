Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'订单号', width:127, sortable:true}, field:{name:'fyj_sales_order_invoice_det__fyj_order_code',type:'string'}},
	{col:{header:'货品编码', width:139, sortable:true}, field:{name:'fyj_sales_order_invoice_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:146, sortable:true}, field:{name:'fyj_sales_order_invoice_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_sales_order_invoice_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_sales_order_invoice_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:41, sortable:true}, field:{name:'fyj_sales_order_invoice_det__fyj_unit',type:'string'}},
	{col:{header:'销售数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_invoice_det__fyj_order_num',type:'float'}},
	{col:{header:'单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_invoice_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_invoice_det__fyj_money',type:'float'}},
	{col:{header:'未开票金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_invoice_det__fyj_not_money',type:'float'}},
	{col:{header:'*开票金额', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_sales_order_invoice_det__fyj_invoice_money',type:'float'}},
	{col:{header:'备注', width:179, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_sales_order_invoice_det__fyj_memo',type:'string'}},
	{col:{header:'开票id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice_det__fyj_invoice_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice_det__fyj_product_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice_det__fyj_order_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_sales_order_invoice_det__fyj_order_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_sales_order_invoice_det'
	};
	
	config.param.substat = true;

	config.eventcfg = {
	dataImportParam: function (srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
		var fyj_customer_id = pform.get('fyj_sales_order_invoice__fyj_customer_id');
		var options = {
			whereSql: 'fyj_sales_order.fyj_customer_id = ?',
			whereValue: fyj_customer_id,
			whereType: 'string',
		};
		return options;
    }
}
		
	return new Jxstar.GridNode(config);
}