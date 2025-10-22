Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'送货地址', width:393, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_customer_attn__fyj_address',type:'string'}},
	{col:{header:'*联系人', width:164, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_customer_attn__fyj_attn_name',type:'string'}},
	{col:{header:'电话号码', width:138, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_customer_attn__fyj_phone',type:'string'}},
	{col:{header:'传真', width:135, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_customer_attn__fyj_fax',type:'string'}},
	{col:{header:'邮箱', width:167, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_customer_attn__fyj_email',type:'string'}},
	{col:{header:'qq', width:151, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_customer_attn__fyj_qq',type:'string'}},
	{col:{header:'微信', width:162, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_customer_attn__fyj_wechat',type:'string'}},
	{col:{header:'默认', width:100, sortable:true, defaultval:'0', align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.Checkbox(),
		renderer:function(value) {
			return value=='1' ? jx.base.yes : jx.base.no;
		}}, field:{name:'fyj_customer_attn__fyj_is_default',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_customer_attn__fyj_customer_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_customer_attn__fyj_attn_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'sel_customer_address'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}