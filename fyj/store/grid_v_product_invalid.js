Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:130, sortable:true}, field:{name:'v_product_invalid__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:197, sortable:true}, field:{name:'v_product_invalid__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:173, sortable:true}, field:{name:'v_product_invalid__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'v_product_invalid__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:48, sortable:true}, field:{name:'v_product_invalid__fyj_unit',type:'string'}},
	{col:{header:'批次号', width:100, sortable:true}, field:{name:'v_product_invalid__fyj_batch_code',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_product_invalid__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'v_product_invalid__fyj_invalid_date',type:'date'}},
	{col:{header:'距离失效天数', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'v_product_invalid__diff_date',type:'int'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_product_invalid__fyj_store_num',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_product_invalid__fyj_list_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'v_product_invalid__fyj_product_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'v_product_invalid'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_batch_code = record.get('v_product_invalid__fyj_batch_code');
     var fyj_product_id = record.get('v_product_invalid__fyj_product_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showBatch( \''+ fyj_batch_code +'\',\''+fyj_product_id+'\')">'+ val +'</a>';
    console.log(html)
     return html;
};
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'v_product_invalid__fyj_batch_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}