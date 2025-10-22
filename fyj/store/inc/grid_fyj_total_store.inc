var storeNumrenderTask = function(val, metaData, record) {
    if(record){
        var store_id = record.get('v_fyj_total_store__fyj_store_id');
         var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
         var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showTotalWater( \''+ store_id +'\')">'+ val +'</a>';
         return html;
    }else{
        return val;
    }
     
};
var storeNumrenderTask2 = function(val, metaData, record) {
    if(record){
        var fyj_product_id = record.get('v_fyj_total_store__fyj_product_id');
         var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
         var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOccupyList( \''+ fyj_product_id +'\',\'3\')">'+ val +'</a>';
         return html;
    }else{
        return val;
    }
     
};
var storeNumrenderTask3 = function(val, metaData, record) {
    if(record){
        var fyj_product_id = record.get('v_fyj_total_store__fyj_product_id');
         var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
         var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOccupyList( \''+ fyj_product_id +'\',\'1\')">'+ val +'</a>';
         return html;
    }else{
        return val;
    }
     
};
var storeNumrenderTask4 = function(val, metaData, record) {
    if(record){
        var fyj_product_id = record.get('v_fyj_total_store__fyj_product_id');
         var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
         var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOccupyList( \''+ fyj_product_id +'\',\'2\')">'+ val +'</a>';
         return html;
    }else{
        return val;
    }
     
};
// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if(cols[i].field){
        if (cols[i].field.name == 'v_fyj_total_store__fyj_occupy_num' ) {
           cols[i].col.renderer = storeNumrenderTask2;
        }
        if (cols[i].field.name == 'v_fyj_total_store__fyj_line_num' ) {
           cols[i].col.renderer = storeNumrenderTask3;
        }
        if (cols[i].field.name == 'v_fyj_total_store__fyj_work_num' ) {
           cols[i].col.renderer = storeNumrenderTask4;
        }
        if (cols[i].field.name == 'v_fyj_total_store__fyj_store_num' ) {
           cols[i].col.renderer = storeNumrenderTask;
        }
    }
}
config.eventcfg = {
    deleteStore: function () {
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var self = this;
        var hdcall = function () {
            //取选择记录的主键值
            var params = 'funid=' + self.define.nodeid;
            for (var i = 0; i < records.length; i++) {
                params += '&keyid=' + records[i].get(self.define.pkcol);
            }

            //设置请求的参数
            params += '&pagetype=grid&eventcode=deleteStore';

            //删除后要处理的内容
            var endcall = function (data) {
                //重新加载数据
                self.grid.getStore().reload();
            };

            //发送请求
            Request.postRequest(params, endcall);
        };
        //确定删除选择的记录吗？
        Ext.Msg.confirm(jx.base.hint, jx.project.tip172, function (btn) {
            if (btn == 'yes') {

                hdcall();
            }
        });
    }
}

