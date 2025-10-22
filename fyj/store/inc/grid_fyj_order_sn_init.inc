config.eventcfg = {
    clearAllSn: function(){
        var grid = this.grid;
        var auditing  = window.auditing;
		if(auditing == '1'||auditing == '3'){
            JxHint.alert(jx.project.tip24);//单据已提交，不能删除
            return false;
        }
        var r=confirm(jx.project.tip26)//此动作将会清除所有数据，确认继续吗？
        if (r==true){
            var src_id = window.src_id;
            var params = 'funid=fyj_order_sn_init&pagetype=editgrid&eventcode=clearAllSn&fyj_det_id='+src_id;
            var endcall = function(data) {
				grid.getStore().reload();
                var src_grid = window.grid;
                src_grid.getStore().reload();
            };
            //发送请求
            Request.postRequest(params, endcall);
        }
    }
};

config.toolext = function(node, tbar, extItems){ 
     //查询数据
	 var query = function(tbar) { 
	    var getValue = function(name){ 
		    var obj = tbar.find('name', name)[0]; 
		    if (Ext.isEmpty(obj)) 
		        return ''; 
	        return obj.getValue(); 
		}; 
		var barcode = getValue('sn_code');
		tbar.find('name','sn_code')[0].setValue('');
		var self = node.page;
		//取得主窗口的数据
 
        //来源单据明细ID 
        var main_id = window.main_id;
		var src_id = window.src_id;
		var auditing = window.auditing;
        var srcgrid = window.grid;
        var fun_id = window.fun_id;
        if(auditing == '1'||auditing=='3'){
            JxHint.alert(jx.project.tip27);//单据已提交，不能新增
            return false;
        }
		var params = "funid=fyj_order_sn_init&eventcode=createBarcode&barcode="+barcode+"&fun_id=fyj_product_store_init_det&src_id="+src_id;
		//alert("请求参数"+params);
		var endcall = function() {
			node.page.getStore().reload();
            var src_grid = window.grid;
            src_grid.getStore().reload();
		};
		//发送请求
		Request.postRequest(params, endcall);
	};
	
	tbar.initialConfig.name = 'jxstar060118_tool_qv';
	//这个名称必须要以"_qv"为后缀，否则选择窗口选择不到值
	var items = [ {xtype:'tbtext', text:jx.project.tip28}, 
		{xtype:'textfield', fieldLabel:jx.project.tip29, name:'sn_code',stateful:true, 
		                readOnly:false,editable:true, anchor:'100%', maxLength:20,
						listeners: { specialkey: function(field, e){
                             if (e.getKey() == e.ENTER) {
                                query(tbar);
                            }
                        }}},
		{xtype:'tbseparator'} 
	];
	for (var i = 0; i < items.length; i++) { 
		tbar.insert(i+1, items[i]); 
	}
	
};

config.initpage = function(gridNode){ 
    var event = gridNode.event;

    
    event.on('beforeimport', function(ge, records) {
        var auditing  = window.auditing;
		if(auditing == '1'||auditing == '3'){
            JxHint.alert(jx.project.tip25);//单据已提交，不能再导入一维码
            return false;
        }
        return true;
    });
    
    event.on('afterdelete', function(ge, records) {
        var src_grid = window.grid;
        src_grid.getStore().reload();
    });
    
    event.on('afterimport', function(ge, records) {
        var src_grid = window.grid;
        src_grid.getStore().reload();
    });

};